"use client";

import { useEffect, useRef, useState } from 'react';
import { FeedPost } from '@/components/feed-post';
import { ActionMenu } from '@/components/action-menu';
import { ListRow } from '@/components/list-row';
import { Modal } from '@/components/modal';
import { ProfileCard } from '@/components/profile-card';
import { PageSurface } from '@/components/page-surface';
import { blockUser, cancelFollowRequest, getConnectionStatus, listSavedPosts, listSavedProfiles, loadAuthSession, removeConnection, removeSavedProfile, sendFollowRequest, type ApiPost, type ApiSavedProfile } from '@/lib/auth';
import type { Post } from '@/lib/data';

type SavedScreenProps = {
  section?: 'posts' | 'profiles';
  posts: Post[];
  onReply?: (post: Post) => void;
  onQuote?: (post: Post) => void;
  onPostUpdated?: (post: Post) => void;
  onPostDeleted?: (post: Post) => void;
  onReactionError?: (message: string) => void;
  onActionSuccess?: (message: string) => void;
};

function getInitials(value: string) {
  return value.replace(/[^A-Za-z0-9]+/g, ' ').trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase() ?? '').join('').slice(0, 2) || 'FR';
}

function mapApiPost(post: ApiPost): Post {
  return {
    id: post.id, publicId: post.public_id, slug: post.slug, kind: post.kind,
    name: post.author_display_name || post.author_username, handle: `@${post.author_username}`,
    initials: getInitials(post.author_display_name || post.author_username), imageUrl: post.profile_picture_url,
    tone: 'mint', createdAt: post.created_at, text: post.content, connectionType: 'following', isConnection: true,
    isSaved: post.saved ?? true, isLiked: post.liked ?? false, replies: post.reply_count, quotes: post.quote_count,
    likeCount: post.like_count ?? 0, savedCount: post.saved_count ?? 0, reactions: 0, media: post.media.map((item) => item.url),
    quotedPost: post.quoted_post ? {
      id: post.quoted_post.id,
      publicId: post.quoted_post.public_id,
      slug: post.quoted_post.slug,
      authorUsername: post.quoted_post.author_username,
      authorDisplayName: post.quoted_post.author_display_name,
      imageUrl: post.quoted_post.profile_picture_url,
      content: post.quoted_post.content,
      mediaCount: post.quoted_post.media_count,
      media: post.quoted_post.media.map((item) => item.url),
      unavailable: post.quoted_post.unavailable,
    } : null,
  };
}

function SavedLoadError({ message, loading, onRetry }: { message: string; loading: boolean; onRetry: () => void }) {
  return (
    <div className="home-feed-message chat-load-error" role="alert">
      <p>{message}</p>
      <button className="button-secondary" type="button" onClick={onRetry} disabled={loading}>
        {loading ? 'Trying again…' : 'Try again'}
      </button>
    </div>
  );
}

function SavedProfileRow({ profile, onRemoved, onError, onSuccess }: { profile: ApiSavedProfile; onRemoved: (id: string) => void; onError?: (message: string) => void; onSuccess?: (message: string) => void }) {
  const [connectionState, setConnectionState] = useState<'loading' | 'error' | 'none' | 'requested' | 'following'>('loading');
  const [requestId, setRequestId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [rowActionBusy, setRowActionBusy] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [unfollowConfirmationOpen, setUnfollowConfirmationOpen] = useState(false);
  const [connectionRetry, setConnectionRetry] = useState(0);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const profileName = profile.available ? (profile.display_name || profile.username || 'Profile') : 'Profile unavailable';
  const profileHandle = profile.available ? `@${profile.username}` : 'This profile is no longer available.';

  useEffect(() => {
    if (!profile.available || !profile.username) return;
    let cancelled = false;
    setConnectionState('loading');
    const session = loadAuthSession();
    if (!session) {
      setConnectionState('error');
      return () => { cancelled = true; };
    }
    getConnectionStatus(session.accessToken, profile.username)
      .then((status) => {
        if (cancelled) return;
        const nextState = status.state === 'following' ? 'following' : status.state === 'requested' ? 'requested' : 'none';
        setConnectionState(nextState);
        setRequestId(status.request?.id ?? null);
      })
      .catch(() => { if (!cancelled) setConnectionState('error'); });
    return () => { cancelled = true; };
  }, [profile.available, profile.username, connectionRetry]);

  async function handleConnection() {
    if (!profile.username || busy || connectionState === 'loading' || connectionState === 'error') return;
    if (connectionState === 'following') {
      if (requestId) setUnfollowConfirmationOpen(true);
      else setConnectionState('error');
      return;
    }
    if (connectionState === 'requested' && !requestId) {
      setConnectionState('error');
      return;
    }
    const session = loadAuthSession();
    if (!session) {
      onError?.('Your session is unavailable. Reload follow status and try again.');
      setConnectionState('error');
      return;
    }
    setBusy(true);
    try {
      if (connectionState === 'none') {
        const request = await sendFollowRequest(session.accessToken, profile.username);
        setConnectionState(request.status === 'accepted' ? 'following' : 'requested');
        setRequestId(request.id);
      } else if (connectionState === 'requested' && requestId) {
        await cancelFollowRequest(session.accessToken, requestId);
        setConnectionState('none');
        setRequestId(null);
      }
    } catch (error) {
      onError?.(error instanceof Error ? error.message : 'Could not update the connection.');
    } finally {
      setBusy(false);
    }
  }

  async function handleUnfollow() {
    const session = loadAuthSession();
    if (!session || !requestId || busy) return;
    setBusy(true);
    try {
      await removeConnection(session.accessToken, requestId);
      setConnectionState('none');
      setRequestId(null);
      setUnfollowConfirmationOpen(false);
    } catch (error) {
      onError?.(error instanceof Error ? error.message : 'Could not unfollow this profile.');
    } finally {
      setBusy(false);
    }
  }

  async function handleRemoveSaved() {
    if (rowActionBusy) return;
    const session = loadAuthSession();
    if (!session) return;
    setRowActionBusy(true);
    try {
      await removeSavedProfile(session.accessToken, profile.id);
      onRemoved(profile.id);
    } catch (error) {
      onError?.(error instanceof Error ? error.message : 'Could not remove saved profile.');
    } finally {
      setRowActionBusy(false);
    }
  }

  async function handleBlock() {
    if (!profile.username || rowActionBusy) return;
    const session = loadAuthSession();
    if (!session || !window.confirm(`Block @${profile.username}?`)) return;
    setRowActionBusy(true);
    try {
      await blockUser(session.accessToken, profile.username);
      onRemoved(profile.id);
      onSuccess?.(`Blocked @${profile.username}; removed from Saved.`);
    } catch (error) {
      onError?.(error instanceof Error ? error.message : 'Could not block user.');
    } finally {
      setRowActionBusy(false);
    }
  }

  const connectionLabel = busy
    ? 'Updating…'
    : connectionState === 'none' ? 'Follow'
      : connectionState === 'requested' ? 'Requested'
        : connectionState === 'following' ? 'Following' : 'Loading…';

  return (
    <>
      <ListRow
        avatar={profile.available ? <ProfileCard href={`/${encodeURIComponent(profile.username!)}/posts`} name={profileName} handle={`@${profile.username}`} initials={profileName.slice(0, 2).toUpperCase()} tone="mint" imageUrl={profile.profile_picture_url} showProfessionalBadge={profile.show_professional_badge} /> : <ProfileCard name={profileName} handle="" initials="?" tone="sage" />}
        title={<span className="sr-only">{profileName}</span>}
        subtitle={<span className="sr-only">{profileHandle}</span>}
        className="saved-row"
        trailing={profile.available ? (
          <span className="saved-profile-actions">
            {connectionState === 'error' ? (
              <span className="saved-profile-relationship-error" role="alert">
                <span>Follow status unavailable.</span>
                <button className="saved-profile-relationship-retry" type="button" aria-label={`Retry follow status for ${profileName}`} onClick={() => setConnectionRetry((attempt) => attempt + 1)}>Try again</button>
              </span>
            ) : (
              <button
                className="button-secondary saved-profile-relationship-button"
                type="button"
                disabled={busy || connectionState === 'loading'}
                aria-busy={busy || connectionState === 'loading'}
                aria-label={connectionState === 'requested' ? `Cancel follow request to ${profileName}` : connectionState === 'following' ? `Following ${profileName}` : connectionState === 'loading' ? `Loading follow status for ${profileName}` : `Follow ${profileName}`}
                aria-pressed={connectionState === 'following'}
                onClick={() => { void handleConnection(); }}
              >
                {connectionState === 'loading' && <i className="fa-solid fa-spinner fa-spin" aria-hidden="true" />}
                {connectionLabel}
              </button>
            )}
            <button ref={menuButtonRef} className="icon-button" type="button" aria-label={`More actions for ${profileName}`} aria-expanded={menuOpen} disabled={rowActionBusy} onClick={() => setMenuOpen(true)}>
              <i className="fa-solid fa-ellipsis-vertical" aria-hidden="true" />
            </button>
            <ActionMenu
              open={menuOpen}
              anchorRef={menuButtonRef}
              items={[
                { label: 'Remove from saved', icon: 'fa-star', disabled: rowActionBusy, onClick: () => { void handleRemoveSaved(); } },
                { label: 'Block user', icon: 'fa-ban', disabled: rowActionBusy, dividerBefore: true, onClick: () => { void handleBlock(); } },
              ]}
              onClose={() => setMenuOpen(false)}
            />
          </span>
        ) : (
          <button className="icon-button" type="button" aria-label="Remove saved profile" title="Remove saved profile" disabled={rowActionBusy} onClick={() => { void handleRemoveSaved(); }}><span className="saved-profile-remove-icon" aria-hidden="true"><i className="fa-solid fa-star" /><i className="fa-solid fa-slash saved-profile-remove-slash" /></span></button>
        )}
      />
      {unfollowConfirmationOpen && <Modal title={`Unfollow ${profileName}?`} onClose={() => setUnfollowConfirmationOpen(false)} closeDisabled={busy} actions={<><button className="button-secondary" type="button" onClick={() => setUnfollowConfirmationOpen(false)} disabled={busy}>Cancel</button><button className="button-primary" type="button" onClick={() => { void handleUnfollow(); }} disabled={busy}>{busy ? 'Unfollowing…' : 'Unfollow'}</button></>}><p>You can follow this profile again at any time.</p></Modal>}
    </>
  );
}

export function SavedScreen({ section = 'posts', posts, onReply, onQuote, onPostUpdated, onPostDeleted, onReactionError, onActionSuccess }: SavedScreenProps) {
  const [savedPosts, setSavedPosts] = useState<Post[]>(posts.filter((post) => post.isSaved));
  const [cursor, setCursor] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(true);
  const [postsHasLoaded, setPostsHasLoaded] = useState(false);
  const [postsLoadError, setPostsLoadError] = useState<string | null>(null);
  const [postsRetryFromStart, setPostsRetryFromStart] = useState(true);
  const [savedProfiles, setSavedProfiles] = useState<ApiSavedProfile[]>([]);
  const [profilesCursor, setProfilesCursor] = useState<string | null>(null);
  const [profilesHasMore, setProfilesHasMore] = useState(true);
  const [profilesLoading, setProfilesLoading] = useState(false);
  const [profilesHasLoaded, setProfilesHasLoaded] = useState(false);
  const [profilesLoadError, setProfilesLoadError] = useState<string | null>(null);
  const [profilesRetryFromStart, setProfilesRetryFromStart] = useState(true);
  const postsRequestInFlight = useRef(false);
  const profilesRequestInFlight = useRef(false);
  const loadMoreRef = useRef<HTMLDivElement | null>(null);
  const profilesLoadMoreRef = useRef<HTMLDivElement | null>(null);

  async function load(reset = false) {
    if (section !== 'posts' || postsRequestInFlight.current) return;
    const session = loadAuthSession();
    if (!session) {
      setPostsRetryFromStart(reset);
      setPostsLoadError('Your session is unavailable. Try again to reload saved posts.');
      setLoading(false);
      return;
    }
    postsRequestInFlight.current = true;
    setPostsRetryFromStart(reset);
    setPostsLoadError(null);
    setLoading(true);
    try {
      const page = await listSavedPosts(session.accessToken, reset ? null : cursor);
      const incoming = page.items.map(mapApiPost);
      setSavedPosts((current) => reset ? incoming : [...current, ...incoming.filter((item) => !current.some((old) => old.id === item.id))]);
      setPostsHasLoaded(true);
      setCursor(page.next_cursor);
      setHasMore(page.has_more);
    } catch {
      setPostsRetryFromStart(reset);
      setPostsLoadError('Couldn’t load saved posts. Check your connection and try again.');
    } finally {
      postsRequestInFlight.current = false;
      setLoading(false);
    }
  }

  async function loadProfiles(reset = false) {
    if (section !== 'profiles' || profilesRequestInFlight.current || (!reset && !profilesCursor)) return;
    const session = loadAuthSession();
    if (!session) {
      setProfilesRetryFromStart(reset);
      setProfilesLoadError('Your session is unavailable. Try again to reload saved profiles.');
      setProfilesLoading(false);
      return;
    }
    profilesRequestInFlight.current = true;
    setProfilesRetryFromStart(reset);
    setProfilesLoadError(null);
    setProfilesLoading(true);
    try {
      const page = await listSavedProfiles(session.accessToken, reset ? null : profilesCursor);
      setSavedProfiles((current) => reset ? page.items : [...current, ...page.items.filter((item) => !current.some((old) => old.id === item.id))]);
      setProfilesHasLoaded(true);
      setProfilesCursor(page.next_cursor);
      setProfilesHasMore(page.has_more);
    } catch {
      setProfilesRetryFromStart(reset);
      setProfilesLoadError('Couldn’t load saved profiles. Check your connection and try again.');
    } finally {
      profilesRequestInFlight.current = false;
      setProfilesLoading(false);
    }
  }

  useEffect(() => { void load(true); }, [section]);
  useEffect(() => { void loadProfiles(true); }, [section]);

  useEffect(() => {
    if (!hasMore || !cursor || postsLoadError || !loadMoreRef.current) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) void load(); }, { rootMargin: '240px' });
    observer.observe(loadMoreRef.current);
    return () => observer.disconnect();
  }, [cursor, hasMore, loading, postsLoadError]);

  useEffect(() => {
    if (section !== 'profiles' || !profilesHasMore || !profilesCursor || profilesLoadError || !profilesLoadMoreRef.current) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) void loadProfiles(); }, { rootMargin: '240px' });
    observer.observe(profilesLoadMoreRef.current);
    return () => observer.disconnect();
  }, [section, profilesCursor, profilesHasMore, profilesLoading, profilesLoadError]);

  function handleUpdated(post: Post) {
    setSavedPosts((current) => post.isSaved ? current.map((item) => item.id === post.id ? post : item) : current.filter((item) => item.id !== post.id));
    onPostUpdated?.(post);
  }

  const showPostsLoading = loading || (!postsHasLoaded && !postsLoadError);
  const showProfilesLoading = profilesLoading || (!profilesHasLoaded && !profilesLoadError);

  return (
    <PageSurface className="saved-feed" variant="list">
      {section === 'posts' ? (
        <>
          <div className="saved-list">
            {postsLoadError && <SavedLoadError message={postsLoadError} loading={loading} onRetry={() => { void load(postsRetryFromStart); }} />}
            {savedPosts.length > 0 ? savedPosts.map((post) => (
              <FeedPost key={post.id} post={post} onReply={onReply} onQuote={onQuote} onPostUpdated={handleUpdated} onPostDeleted={(deleted) => { setSavedPosts((current) => current.filter((item) => item.id !== deleted.id)); onPostDeleted?.(deleted); }} onReactionError={onReactionError} />
            )) : !showPostsLoading && !postsLoadError ? (
              <div className="connections-empty saved-empty">
                <i className="fa-solid fa-star" aria-hidden="true" />
                <p>No saved posts yet.</p>
                <span>Save a post to find it here.</span>
              </div>
            ) : null}
          </div>
          {showPostsLoading && <div className="home-feed-message" role="status">Loading saved posts...</div>}
          {hasMore && <div ref={loadMoreRef} className="saved-load-more" aria-hidden="true" />}
        </>
      ) : (
        <>
          <div className="saved-list">
            {profilesLoadError && <SavedLoadError message={profilesLoadError} loading={profilesLoading} onRetry={() => { void loadProfiles(profilesRetryFromStart); }} />}
            {savedProfiles.length > 0 ? savedProfiles.map((profile) => <SavedProfileRow key={profile.id} profile={profile} onRemoved={(id) => setSavedProfiles((current) => current.filter((item) => item.id !== id))} onError={onReactionError} onSuccess={onActionSuccess} />) : !showProfilesLoading && !profilesLoadError ? (
              <div className="connections-empty saved-empty">
                <i className="fa-solid fa-bookmark" aria-hidden="true" />
                <p>No saved profiles yet.</p>
                <span>Save a profile from its action menu to find it here.</span>
              </div>
            ) : null}
          </div>
          {showProfilesLoading && <div className="home-feed-message" role="status">Loading saved profiles...</div>}
          {profilesHasMore && <div ref={profilesLoadMoreRef} className="saved-load-more" aria-hidden="true" />}
        </>
      )}
    </PageSurface>
  );
}
