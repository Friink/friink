'use client';

import { ListRow } from '@/components/list-row';
import { PageSurface } from '@/components/page-surface';
import { ProfileCard } from '@/components/profile-card';
import { formatRelativeTime } from '@/lib/time';
import Link from 'next/link';
import { useEffect, useRef } from 'react';

type NotificationKind = 'request' | 'like' | 'service' | 'reply' | 'login' | 'verification' | 'follow' | 'mention' | 'chat';

export type NotificationItem = {
  id: string;
  kind: NotificationKind;
  name: string;
  handle: string;
  text: string;
  createdAt: string;
  initials: string;
  tone: 'coral' | 'sage' | 'sun' | 'mint';
  showProfessionalBadge?: boolean;
  unread?: boolean;
  href?: string;
  actions?: NotificationAction[];
};

export type NotificationAction = {
  label: string;
  onClick: () => void;
  busy?: boolean;
};

function getIcon(kind: NotificationKind) {
  switch (kind) {
    case 'request':
      return 'fa-user-plus';
    case 'like':
      return 'fa-heart';
    case 'service':
      return 'fa-briefcase';
    case 'reply':
      return 'fa-reply';
    case 'login':
      return 'fa-shield-halved';
    case 'verification':
      return 'fa-badge-check';
    case 'mention':
      return 'fa-at';
    case 'chat':
      return 'fa-message';
    case 'follow':
    default:
      return 'fa-user-group';
  }
}

function profileHref(handle: string) {
  return `/${handle.replace('@', '')}`;
}

type NotificationsScreenProps = {
  notifications?: NotificationItem[];
  onMarkRead?: (notificationId: string) => void | Promise<boolean>;
  emptyMessage?: string;
};

export function NotificationsScreen({ notifications = [], onMarkRead, emptyMessage = 'No notifications yet.' }: NotificationsScreenProps) {
  const markedReadIds = useRef(new Set<string>());
  const unreadIdsRef = useRef(new Set<string>());
  const waitForReentryIds = useRef(new Set<string>());
  const visibilityTimers = useRef(new Map<string, number>());
  const visibilityRatios = useRef(new Map<string, number>());
  const onMarkReadRef = useRef(onMarkRead);
  const unreadIds = notifications.filter((notification) => notification.unread).map((notification) => notification.id).join('|');
  unreadIdsRef.current = new Set(notifications.filter((notification) => notification.unread).map((notification) => notification.id));

  useEffect(() => {
    onMarkReadRef.current = onMarkRead;
  }, [onMarkRead]);

  function markRead(notificationId: string) {
    if (markedReadIds.current.has(notificationId) || !unreadIdsRef.current.has(notificationId)) return;
    waitForReentryIds.current.delete(notificationId);
    markedReadIds.current.add(notificationId);
    unreadIdsRef.current.delete(notificationId);
    const timer = visibilityTimers.current.get(notificationId);
    if (timer !== undefined) window.clearTimeout(timer);
    visibilityTimers.current.delete(notificationId);
    const result = onMarkReadRef.current?.(notificationId);
    if (result && typeof result.then === 'function') {
      void result.then((saved) => {
        if (!saved) {
          markedReadIds.current.delete(notificationId);
          unreadIdsRef.current.add(notificationId);
          waitForReentryIds.current.add(notificationId);
        }
      }).catch(() => {
        markedReadIds.current.delete(notificationId);
        unreadIdsRef.current.add(notificationId);
        waitForReentryIds.current.add(notificationId);
      });
    }
  }

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const nodes = document.querySelectorAll<HTMLElement>('[data-notification-id]');
    nodes.forEach((node) => {
      const id = node.dataset.notificationId;
      if (!id || node.dataset.notificationUnread !== 'true' || markedReadIds.current.has(id)) return;
      const observer = new IntersectionObserver((entries) => {
        const entry = entries[0];
        if (!entry) return;
        visibilityRatios.current.set(id, entry.intersectionRatio);
        if (entry.intersectionRatio < 0.5) {
          const timer = visibilityTimers.current.get(id);
          if (timer !== undefined) window.clearTimeout(timer);
          visibilityTimers.current.delete(id);
          waitForReentryIds.current.delete(id);
          return;
        }
        if (markedReadIds.current.has(id) || waitForReentryIds.current.has(id) || visibilityTimers.current.has(id)) return;
        const timer = window.setTimeout(() => {
          visibilityTimers.current.delete(id);
          if ((visibilityRatios.current.get(id) ?? 0) >= 0.5) markRead(id);
        }, 1000);
        visibilityTimers.current.set(id, timer);
      }, { threshold: [0, 0.5, 1] });
      observer.observe(node);
      observers.push(observer);
    });
    return () => {
      observers.forEach((observer) => observer.disconnect());
      visibilityTimers.current.forEach((timer) => window.clearTimeout(timer));
      visibilityTimers.current.clear();
      visibilityRatios.current.clear();
    };
  }, [unreadIds]);

  return (
    <PageSurface className="notifications-screen" variant="list">
      <div className="notifications-list">
        {notifications.length > 0 ? notifications.map((notification) => (
          <div
            key={notification.id}
            data-notification-id={notification.id}
            data-notification-unread={notification.unread ? 'true' : 'false'}
            onFocusCapture={() => markRead(notification.id)}
            onClickCapture={() => markRead(notification.id)}
          >
            <ListRow
              title={
                <ProfileCard
                  name={notification.name}
                  handle={notification.handle}
                  tone={notification.tone}
                  initials={notification.initials}
                  href={profileHref(notification.handle)}
                  showProfessionalBadge={notification.showProfessionalBadge}
                />
              }
              subtitle={
                notification.href ? (
                  <Link className="notification-copy-text notification-post-link" href={notification.href}>
                    {notification.text}
                  </Link>
                ) : <span className="notification-copy-text">{notification.text}</span>
              }
              trailing={
                <span className="notification-meta">
                  <i className={`fa-solid ${getIcon(notification.kind)}`} aria-hidden="true" />
                  <span>{formatRelativeTime(notification.createdAt)}</span>
                  {notification.actions?.length ? (
                    <span className="notification-actions">
                      {notification.actions.map((action) => (
                        <button key={action.label} className="text-link" type="button" onClick={(event) => { event.stopPropagation(); action.onClick(); }} disabled={action.busy}>
                          {action.busy ? 'Working…' : action.label}
                        </button>
                      ))}
                    </span>
                  ) : null}
                </span>
              }
              unread={notification.unread}
              className="notification-row"
            />
          </div>
        )) : (
          <div className="connections-empty">
            <i className="fa-solid fa-bell" aria-hidden="true" />
            <p>{emptyMessage}</p>
            <span>Follow activity and requests will appear here.</span>
          </div>
        )}
      </div>
    </PageSurface>
  );
}
