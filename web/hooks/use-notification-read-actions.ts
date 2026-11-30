import { useCallback, useRef, type Dispatch, type SetStateAction } from 'react';
import type { NotificationItem } from '@/components/notifications-screen';
import { getUnreadNotificationCount, loadAuthSession, markNotificationRead as sendMarkNotificationRead } from '@/lib/auth';

type UseNotificationReadActionsOptions = {
  notifications: NotificationItem[];
  unreadCount: number;
  setNotifications: Dispatch<SetStateAction<NotificationItem[]>>;
  setUnreadCount: Dispatch<SetStateAction<number>>;
};

export function useNotificationReadActions({ notifications, unreadCount, setNotifications, setUnreadCount }: UseNotificationReadActionsOptions) {
  const readIds = useRef(new Set<string>());
  const pendingReads = useRef(new Map<string, Promise<boolean>>());
  const actionCompletedIds = useRef(new Set<string>());
  const unreadCountRef = useRef<number | null>(null);
  const mutationCount = useRef(0);

  const markRead = useCallback((notificationId: string): Promise<boolean> => {
    const session = loadAuthSession();
    if (!session) return Promise.resolve(false);
    const pending = pendingReads.current.get(notificationId);
    if (pending) return pending;
    if (readIds.current.has(notificationId)) return Promise.resolve(true);
    const notification = notifications.find((item) => item.id === notificationId);
    if (!notification?.unread) return Promise.resolve(true);

    readIds.current.add(notificationId);
    mutationCount.current += 1;
    unreadCountRef.current = Math.max(0, (unreadCountRef.current ?? unreadCount) - 1);
    setNotifications((current) => current.map((item) => item.id === notificationId ? { ...item, unread: false, tone: 'sage' } : item));
    setUnreadCount((current) => Math.max(0, current - 1));

    const request = sendMarkNotificationRead(session.accessToken, notificationId)
      .then(() => true)
      .catch(() => {
        readIds.current.delete(notificationId);
        setNotifications((current) => current.map((item) => item.id === notificationId ? { ...item, unread: true, tone: 'mint' } : item));
        return getUnreadNotificationCount(session.accessToken)
          .then((response) => setUnreadCount(response.count))
          .catch(() => undefined)
          .then(() => false);
      })
      .finally(() => {
        pendingReads.current.delete(notificationId);
        mutationCount.current = Math.max(0, mutationCount.current - 1);
      });
    pendingReads.current.set(notificationId, request);
    return request;
  }, [notifications, setNotifications, setUnreadCount, unreadCount]);

  return { readIds, pendingReads, actionCompletedIds, unreadCountRef, mutationCount, markRead };
}
