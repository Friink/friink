"use client";

import { Fragment, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AppShell } from '@/components/app-shell';
import { SessionRecoveryScreen } from '@/components/session-recovery-screen';
import { useAppAccountLogout } from '@/components/use-app-account-logout';
import { Composer } from '@/components/composer';
import { ChatMediaGallery } from '@/components/chat-media-gallery';
import { ProfileCard } from '@/components/profile-card';
import { acceptChatRequest, AuthApiError, CHAT_MESSAGE_MAX_LENGTH, getChatContext, getChatContextById, isTerminalRefreshFailure, loadAuthSession, loadCachedAuthUser, restoreAuthSessionForEntry, saveAuthSession, sendConversationMessage, sendMessageToUser, type ApiChatContext, type ApiMessage, type AuthUser } from '@/lib/auth';
import { isNetworkRestoreFailure, restoreWithSessionRetries } from '@/lib/session-recovery';
import { PollingChatTransport } from '@/lib/chat-transport';
import { formatRelativeTime } from '@/lib/time';
import { useAppShellState } from '@/components/app-shell-state-provider';

type ChatClientProps = { username?: string; conversationId?: string };

type ReceiptState = {
  unreadCount: number;
  firstUnreadMessageId: string | null;
  lastReadMessageId: string | null;
  peerDeliveredMessageId: string | null;
  peerReadMessageId: string | null;
};

function mergeMessages(current: ApiMessage[], incoming: ApiMessage[]) {
  const messages = new Map(current.map((message) => [message.id, message]));
  incoming.forEach((message) => messages.set(message.id, message));
  return [...messages.values()].sort((left, right) => new Date(left.created_at).getTime() - new Date(right.created_at).getTime());
}

export function ChatClient({ username, conversationId }: ChatClientProps) {
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(() => loadAuthSession()?.user ?? null);
  const { handleLogout, logoutError } = useAppAccountLogout(setUser);
  const chatIdentity = user?.id ?? loadAuthSession()?.user.id ?? loadCachedAuthUser()?.id ?? 'chat-recovery';
  const chatKey = conversationId ?? username?.toLocaleLowerCase() ?? 'new';
  const [context, setContext] = useState<ApiChatContext | null>(null);
  const [contextLoading, setContextLoading] = useState(true);
  const conversation = context?.conversation ?? null;
  // Message history is server-authoritative. Keep it local to this mounted
  // conversation so session restoration cannot write the reload response under
  // the temporary recovery identity used before Better Auth is restored.
  const [messages, setMessages] = useState<ApiMessage[]>([]);
  const [draft, setDraft] = useAppShellState(chatIdentity, `chatDraft:${chatKey}`, '');
  const [busy, setBusy] = useAppShellState(chatIdentity, `chatBusy:${chatKey}`, false);
  const [error, setError] = useAppShellState<string | null>(chatIdentity, `chatError:${chatKey}`, null);
  const [retryMessageId, setRetryMessageId] = useAppShellState<string | null>(chatIdentity, `chatRetryMessage:${chatKey}`, null);
  const [chatAccessDenied, setChatAccessDenied] = useState(false);
  const [sessionReady, setSessionReady] = useState(() => Boolean(loadAuthSession()));
  const [entryError, setEntryError] = useState<string | null>(null);
  const [entryCanTakeMeBack, setEntryCanTakeMeBack] = useState(false);
  const [receiptState, setReceiptState] = useState<ReceiptState>({ unreadCount: 0, firstUnreadMessageId: null, lastReadMessageId: null, peerDeliveredMessageId: null, peerReadMessageId: null });
  const lastReadMessageRef = useRef<string | null>(null);
  const initiallyScrolledConversationRef = useRef<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setContextLoading(true);
    setEntryError(null);
    const controller = new AbortController();
    let unsubscribe: () => void = () => undefined;

    async function loadConversation() {
      let session = loadAuthSession();
      if (!session) {
        const cachedUser = loadCachedAuthUser();
        if (cachedUser) setUser(cachedUser);
        try {
          session = await restoreWithSessionRetries(() => restoreAuthSessionForEntry(), controller.signal);
          saveAuthSession(session);
        } catch (nextError) {
          if (cancelled || controller.signal.aborted) return;
          if (isTerminalRefreshFailure(nextError)) { setUser(null); setSessionReady(false); router.replace('/home'); }
          else if (loadCachedAuthUser()) {
            setEntryError(isNetworkRestoreFailure(nextError) ? 'We can’t connect to confirm your session. Your conversation is hidden.' : 'We couldn’t confirm your session. Your conversation is hidden.');
            setEntryCanTakeMeBack(!isNetworkRestoreFailure(nextError));
          }
          else router.replace(isNetworkRestoreFailure(nextError) ? '/home?session_recovery=network' : '/home?session_recovery=offline');
          return;
        }
      }

      if (cancelled) return;
      setUser(session.user);
      setSessionReady(true);
      setEntryError(null);
      const transport = new PollingChatTransport(session.accessToken);

      try {
        const nextContext = conversationId
          ? await getChatContextById(session.accessToken, conversationId)
          : await getChatContext(session.accessToken, username!);
        if (cancelled) return;
        if (username && nextContext.conversation?.id) {
          router.replace(`/chats/${encodeURIComponent(nextContext.conversation.id)}`);
          return;
        }
        setContext(nextContext);
        if (!nextContext.conversation) {
          setContextLoading(false);
          return;
        }
        const page = await transport.loadMessages(nextContext.conversation.id);
        if (cancelled) return;
        setMessages((current) => {
          const committedIds = new Set(page.items.map((message) => message.client_message_id).filter((id): id is string => Boolean(id)));
          const pending = current.filter((message) => !message.id.startsWith('pending-') || !committedIds.has(message.id.slice('pending-'.length)));
          return mergeMessages(pending, page.items);
        });
        setError(null);
        lastReadMessageRef.current = page.last_read_message_id;
        setReceiptState({ unreadCount: page.unread_count, firstUnreadMessageId: page.first_unread_message_id, lastReadMessageId: page.last_read_message_id, peerDeliveredMessageId: page.peer_delivered_message_id, peerReadMessageId: page.peer_read_message_id });
        unsubscribe = transport.subscribe(nextContext.conversation.id, page.next_cursor, (event) => {
          setMessages((current) => mergeMessages(current, event.page.items));
          setReceiptState((current) => ({ ...current, unreadCount: event.page.unread_count, firstUnreadMessageId: event.page.first_unread_message_id, peerDeliveredMessageId: event.page.peer_delivered_message_id, peerReadMessageId: event.page.peer_read_message_id }));
        });
        setContextLoading(false);
      } catch (nextError) {
        if (!cancelled) {
          if (isTerminalRefreshFailure(nextError)) {
            setUser(null);
            setSessionReady(false);
            router.replace('/home');
            return;
          }
          setChatAccessDenied(nextError instanceof AuthApiError && nextError.status === 403);
          setError(nextError instanceof Error ? nextError.message : 'Could not load this conversation.');
          setContextLoading(false);
        }
      }
    }

    void loadConversation();

    return () => {
      cancelled = true;
      controller.abort();
      unsubscribe();
    };
  }, [conversationId, router, username]);

  useEffect(() => {
    if (!conversation?.id || !messages.length || initiallyScrolledConversationRef.current === conversation.id) return;
    initiallyScrolledConversationRef.current = conversation.id;
    const frame = window.requestAnimationFrame(() => {
      window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'auto' });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [conversation?.id, messages.length]);

  useEffect(() => {
    const container = document.querySelector('.chat-messages');
    const session = loadAuthSession();
    if (!container || !conversation || !user || !session || !messages.length || chatAccessDenied) return;
    const observer = new IntersectionObserver((entries) => {
      let furthestVisibleIncoming: ApiMessage | null = null;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const message = messages.find((item) => item.id === entry.target.getAttribute('data-message-id') && item.sender_id !== user.id);
        if (message) furthestVisibleIncoming = message;
      }
      if (!furthestVisibleIncoming) return;
      const currentIndex = messages.findIndex((message) => message.id === lastReadMessageRef.current);
      const visibleIndex = messages.findIndex((message) => message.id === furthestVisibleIncoming?.id);
      if (visibleIndex <= currentIndex) return;
      lastReadMessageRef.current = furthestVisibleIncoming.id;
      setReceiptState((current) => ({ ...current, lastReadMessageId: furthestVisibleIncoming!.id, unreadCount: Math.max(0, current.unreadCount - messages.filter((message, index) => index > currentIndex && index <= visibleIndex && message.sender_id !== user.id).length), firstUnreadMessageId: messages.find((message, index) => index > visibleIndex && message.sender_id !== user.id)?.id || null }));
      void new PollingChatTransport(session.accessToken).markRead(conversation.id, furthestVisibleIncoming.id).catch(() => undefined);
    }, { threshold: 0.6 });
    container.querySelectorAll('[data-message-id]').forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [chatAccessDenied, conversation?.id, messages, user]);

  async function sendMessage(event: React.FormEvent<HTMLFormElement>, media: File[]) {
    event.preventDefault();
    const text = draft.trim();
    const session = loadAuthSession();
    if ((!text && !media.length) || !context?.can_send || !session || busy) return;

    const clientMessageId = retryMessageId ?? crypto.randomUUID();
    setRetryMessageId(clientMessageId);
    const optimisticMediaUrls = media.map((file) => URL.createObjectURL(file));
    const optimisticMessage = conversation ? {
      id: `pending-${clientMessageId}`,
      conversation_id: conversation.id,
      sender_id: session.user.id,
      content: text,
      created_at: new Date().toISOString(),
      media: optimisticMediaUrls.map((url) => ({ url })),
    } satisfies ApiMessage : null;
    if (optimisticMessage) setMessages((current) => mergeMessages(current, [optimisticMessage]));
    setDraft('');
    setBusy(true);
    try {
      if (!conversation && !username) return;
      const sent = conversation
        ? await sendConversationMessage(session.accessToken, conversation.id, text, clientMessageId, media)
        : await sendMessageToUser(session.accessToken, username!, text, clientMessageId, media);
      if (optimisticMessage) setMessages((current) => mergeMessages(current.filter((message) => message.id !== optimisticMessage.id), [sent]));
      setRetryMessageId(null);
      optimisticMediaUrls.forEach((url) => URL.revokeObjectURL(url));
      const nextContext = conversation
        ? await getChatContextById(session.accessToken, conversation.id)
        : await getChatContext(session.accessToken, username!);
      setContext(nextContext);
      if (username && nextContext.conversation?.id) {
        router.replace(`/chats/${encodeURIComponent(nextContext.conversation.id)}`);
      }
      if (!optimisticMessage) setMessages((current) => mergeMessages(current, [sent]));
    } catch (nextError) {
      if (optimisticMessage) setMessages((current) => current.filter((message) => message.id !== optimisticMessage.id));
      optimisticMediaUrls.forEach((url) => URL.revokeObjectURL(url));
      setError(nextError instanceof Error ? nextError.message : 'Could not send message.');
      setDraft(text);
    } finally {
      setBusy(false);
    }
  }

  async function handleAcceptRequest() {
    const session = loadAuthSession();
    if (!session || !conversation) return;
    try {
      const accepted = await acceptChatRequest(session.accessToken, conversation.id);
      setContext((current) => current ? { ...current, conversation: accepted, can_send: true, composer_placeholder: 'Write a message...', status: 'accepted' } : current);
    } catch (nextError) {
      setError(nextError instanceof Error ? nextError.message : 'Could not accept this request.');
    }
  }

  if (user && (!sessionReady || contextLoading)) return <AppShell user={user} onLogout={handleLogout} logoutError={logoutError} initialScreen="messages" showTabs={false} showFloatingBar={false} entryPending entryMessage={entryError} onRetryEntry={() => window.location.reload()} onTakeMeBackEntry={entryCanTakeMeBack ? () => router.replace('/home?session_recovery=offline') : undefined} />;

  if (!user) return <SessionRecoveryScreen status="loading" />;

  const participant = context?.participant || conversation?.participant;
  const displayName = participant?.display_name || participant?.username || (username ? `@${username}` : 'Chat');
  const handle = participant?.username ? `@${participant.username}` : username ? `@${username}` : '';
  const participantUsername = participant?.username || username;
  function getReceiptStatus(message: ApiMessage) {
    if (!user || message.sender_id !== user.id) return 'sent';
    const messageIndex = messages.findIndex((item) => item.id === message.id);
    const deliveredIndex = messages.findIndex((item) => item.id === receiptState.peerDeliveredMessageId);
    const readIndex = messages.findIndex((item) => item.id === receiptState.peerReadMessageId);
    if (readIndex >= messageIndex && readIndex >= 0) return 'read';
    if (deliveredIndex >= messageIndex && deliveredIndex >= 0) return 'delivered';
    return message.receipt_status || 'sent';
  }

  return (
    <AppShell
      user={user}
      onLogout={handleLogout}
      logoutError={logoutError}
      initialScreen="messages"
      showTabs={false}
      floatingBarContent={<Composer draft={draft} onDraftChange={setDraft} onSend={sendMessage} multiline enableMentions enableMedia mediaTargetLabel="message" maxLength={CHAT_MESSAGE_MAX_LENGTH} showCount placeholder={context?.composer_placeholder || 'Write a message...'} disabled={!context?.can_send || chatAccessDenied} disabledPlaceholder={context?.composer_placeholder || 'Chat unavailable'} busy={busy} />}
    >
      <section className="messages-screen chat-screen">
        <div className="chat-header">
          <ProfileCard href={participantUsername ? `/${encodeURIComponent(participantUsername)}/posts` : '/chats'} name={displayName} handle={handle} imageUrl={participant?.profile_picture_url} showProfessionalBadge={participant?.show_professional_badge} />
          {context?.status === 'pending' && conversation && conversation.requester_id !== user.id ? <button className="button-primary chat-accept-button" type="button" onClick={handleAcceptRequest}>Accept request</button> : null}
        </div>

        {error && <p className="home-feed-message" role="alert">{error}</p>}
        <div className="chat-messages">
          {messages.length > 0 && <p className="chat-date">{formatRelativeTime(messages[0].created_at)}</p>}
          {messages.map((message) => (
            <Fragment key={message.id}>
              {receiptState.firstUnreadMessageId === message.id ? <div className="chat-unread-divider" role="status">Unread messages</div> : null}
              <div className={`chat-bubble-row ${message.sender_id === user.id ? 'mine' : ''}`} data-message-id={message.id}>
                <div className="chat-bubble">
                  {message.content ? <p>{message.content}</p> : null}
                  {message.media.length ? <ChatMediaGallery urls={message.media.map((item) => item.url)} senderName={message.sender_id === user.id ? 'Your' : displayName} /> : null}
                  <small>{formatRelativeTime(message.created_at)}{message.sender_id === user.id ? <span className={`chat-receipt chat-receipt-${getReceiptStatus(message)}`} aria-label={`${getReceiptStatus(message)} message`} title={`${getReceiptStatus(message)} message`}><span className="chat-receipt-mark">✓</span>{getReceiptStatus(message) !== 'sent' ? <span className="chat-receipt-mark chat-receipt-mark-second">✓</span> : null}</span> : null}</small>
                </div>
              </div>
            </Fragment>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
