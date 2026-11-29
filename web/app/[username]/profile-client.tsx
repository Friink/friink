"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AppShell } from '@/components/app-shell';
import { ProfileScreen } from '@/components/profile-screen';
import { useAppAccountLogout } from '@/components/use-app-account-logout';
import { getPublicUser, isTerminalRefreshFailure, listFollowers, listFollowing, listLikedPosts, listPublicUserPosts, listPublicUserReplies, loadAuthSession, loadCachedAuthUser, restoreAuthSessionForEntry, saveAuthSession, type ApiPost, type AuthUser } from '@/lib/auth';
import { isNetworkRestoreFailure, restoreWithSessionRetries } from '@/lib/session-recovery';
import type { Post } from '@/lib/data';

type ProfileClientProps = {
  username: string;
  initialTab?: 'posts' | 'replies' | 'likes';
};

function getInitials(value: string) {
  return value.replace(/[^A-Za-z0-9]+/g, ' ').trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase() ?? '').join('').slice(0, 2) || 'FR';
}

function mapApiPost(post: ApiPost): Post {
  return {
    id: post.id, publicId: post.public_id, slug: post.slug, kind: post.kind, parentPostId: post.parent_post_id,
    name: post.author_display_name || post.author_username, handle: `@${post.author_username}`,
    initials: getInitials(post.author_display_name || post.author_username), imageUrl: post.profile_picture_url, showProfessionalBadge: post.show_professional_badge,
    tone: 'mint', createdAt: post.created_at, text: post.content, connectionType: 'following', isConnection: true,
    isSaved: post.saved ?? false, isLiked: post.liked ?? false, replies: post.reply_count, quotes: post.quote_count,
    likeCount: post.like_count ?? 0, savedCount: post.saved_count ?? 0, reactions: 0, media: post.media.map((item) => item.url),
    quotedPost: post.quoted_post ? {
      id: post.quoted_post.id,
      publicId: post.quoted_post.public_id,
      slug: post.quoted_post.slug,
      authorUsername: post.quoted_post.author_username,
      authorDisplayName: post.quoted_post.author_display_name,
      imageUrl: post.quoted_post.profile_picture_url,
      showProfessionalBadge: post.quoted_post.show_professional_badge,
      content: post.quoted_post.content,
      mediaCount: post.quoted_post.media_count,
      media: post.quoted_post.media.map((item) => item.url),
      unavailable: post.quoted_post.unavailable,
    } : null,
  };
}

export function ProfileClient({ username, initialTab = 'posts' }: ProfileClientProps) {
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(() => loadAuthSession()?.user ?? null);
  const { handleLogout, logoutError } = useAppAccountLogout(setUser);
  const [profileUser, setProfileUser] = useState<AuthUser | null>(null);
  const [profileStats, setProfileStats] = useState<{ followers: number; following: number } | null>(null);
  const [profilePosts, setProfilePosts] = useState<Post[]>([]);
  const [profileReplies, setProfileReplies] = useState<Post[]>([]);
  const [likedPosts, setLikedPosts] = useState<Post[]>([]);
  const [likedCursor, setLikedCursor] = useState<string | null>(null);
  const [likedHasMore, setLikedHasMore] = useState(false);
  const [likedLoading, setLikedLoading] = useState(false);
  const [profileStatus, setProfileStatus] = useState<'loading' | 'ready' | 'unavailable'>('loading');
  const [authCheckComplete, setAuthCheckComplete] = useState(() => Boolean(loadAuthSession()));
  const [sessionReady, setSessionReady] = useState(() => Boolean(loadAuthSession()));
  const [sessionError, setSessionError] = useState<'offline' | 'expired' | 'security' | 'network' | null>(null);
  const [entryRetrying, setEntryRetrying] = useState(false);

  useEffect(() => {
    const session = loadAuthSession();
    if (session) {
      setUser(session.user);
      setSessionReady(true);
      setAuthCheckComplete(true);
      return;
    }

    const cachedUser = loadCachedAuthUser();
    if (cachedUser) setUser(cachedUser);

    let active = true;
    const controller = new AbortController();
    restoreWithSessionRetries(() => restoreAuthSessionForEntry(), controller.signal)
      .then((restoredSession) => {
        if (!active || controller.signal.aborted) return;
        saveAuthSession(restoredSession);
        setUser(restoredSession.user);
        setSessionReady(true);
        setSessionError(null);
        setAuthCheckComplete(true);
      })
      .catch((error) => {
        if (!active || controller.signal.aborted) return;
        setAuthCheckComplete(true);
        if (isTerminalRefreshFailure(error)) {
          setUser(null);
          setSessionReady(false);
        } else if (isNetworkRestoreFailure(error)) {
          if (cachedUser) {
            setSessionError('network');
          }
        } else {
          setSessionError('offline');
        }
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [router]);

  useEffect(() => {
    let active = true;
    const profileHandle = username;
    const session = loadAuthSession();
    const isOwnProfile = Boolean(user && profileHandle.toLowerCase() === user.username.toLowerCase());

    if (isOwnProfile) {
      if (active) {
        setProfileUser(null);
        setProfileStatus('ready');
      }
      return;
    }

    setProfileStatus('loading');
    getPublicUser(profileHandle, session?.accessToken)
      .then((publicUser) => {
        if (!active) return;
        setProfileUser({
          ...(user ?? {
            id: publicUser.id,
            name: publicUser.name,
            email: '',
            username: publicUser.username,
            about: publicUser.about,
            dateOfBirth: '',
            createdAt: '',
            accountRegion: null,
            location: null,
            useIntent: null,
            showProfessionalBadge: false,
            profilePictureUrl: null,
            profilePictureUpdatedAt: null,
            isPrivate: publicUser.isPrivate,
            likesVisible: publicUser.likesVisible,
            isStaff: false,
            setupStep: 1,
            setupCompleted: true,
            status: 'active',
            emailVerifiedAt: null,
          }),
          id: publicUser.id,
          name: publicUser.name,
          username: publicUser.username,
          about: publicUser.about,
          isPrivate: publicUser.isPrivate,
          likesVisible: publicUser.likesVisible,
          showProfessionalBadge: publicUser.showProfessionalBadge,
          profilePictureUrl: publicUser.profilePictureUrl,
          profilePictureUpdatedAt: publicUser.profilePictureUpdatedAt,
          email: user?.email ?? `${publicUser.username}@friink.local`,
          canViewContent: publicUser.canViewContent,
        });
        setProfileStatus('ready');
      })
      .catch(() => {
        if (!active) return;
        setProfileUser(null);
        setProfileStatus('unavailable');
      });

    return () => {
      active = false;
    };
  }, [user, username]);

  useEffect(() => {
    if (initialTab !== 'replies') return;
    let active = true;
    const profileHandle = username;
    setProfileReplies([]);
    listPublicUserReplies(profileHandle)
      .then((page) => { if (active) setProfileReplies(page.items.map(mapApiPost)); })
      .catch(() => { if (active) setProfileReplies([]); });
    return () => { active = false; };
  }, [user, username, initialTab]);

  useEffect(() => {
    let active = true;
    const profileHandle = username;
    setProfilePosts([]);
    listPublicUserPosts(profileHandle)
      .then((page) => {
        if (active) setProfilePosts(page.items.map(mapApiPost));
      })
      .catch(() => {
        if (active) setProfilePosts([]);
      });
    return () => {
      active = false;
    };
  }, [user, username]);

  async function loadLikedPosts(reset = false) {
    if (!user || likedLoading || (!reset && !likedCursor)) return;
    const session = loadAuthSession();
    if (!session) return;
    setLikedLoading(true);
    try {
      const page = await listLikedPosts(session.accessToken, username || user.username, reset ? null : likedCursor);
      const incoming = page.items.map(mapApiPost);
      setLikedPosts((current) => reset ? incoming : [...current, ...incoming.filter((item) => !current.some((old) => old.id === item.id))]);
      setLikedCursor(page.next_cursor);
      setLikedHasMore(page.has_more);
    } catch {
      if (reset) {
        setLikedPosts([]);
        setLikedCursor(null);
        setLikedHasMore(false);
      }
    } finally {
      setLikedLoading(false);
    }
  }

  useEffect(() => {
    if (initialTab !== 'likes') return;
    setLikedPosts([]);
    setLikedCursor(null);
    setLikedHasMore(false);
    void loadLikedPosts(true);
  }, [user, username, initialTab]);

  useEffect(() => {
    let active = true;
    const profileHandle = username;
    setProfileStats(null);
    if (profileUser?.canViewContent === false) return;

    Promise.all([listFollowers(profileHandle), listFollowing(profileHandle)])
      .then(([followers, following]) => {
        if (!active) return;
        setProfileStats({ followers: followers.count, following: following.count });
      })
      .catch(() => {
        if (active) setProfileStats(null);
      });

    return () => {
      active = false;
    };
  }, [profileUser, user, username]);

  async function retryEntryRestore() {
    if (entryRetrying) return;
    setEntryRetrying(true);
    try {
      const restored = await restoreAuthSessionForEntry();
      saveAuthSession(restored);
      setUser(restored.user);
      setSessionReady(true);
      setSessionError(null);
      setAuthCheckComplete(true);
    } catch (error) {
      if (isTerminalRefreshFailure(error)) {
        router.replace('/home');
      } else {
        setSessionError(isNetworkRestoreFailure(error) ? 'network' : 'offline');
      }
    } finally {
      setEntryRetrying(false);
    }
  }

  if (user && !sessionReady) {
    return <AppShell user={user} onLogout={handleLogout} logoutError={logoutError} initialScreen="profile" entryPending entryMessage={sessionError ? 'We couldn’t confirm your session. Your private profile data is still hidden.' : null} entryRetrying={entryRetrying} onRetryEntry={() => void retryEntryRestore()} onTakeMeBackEntry={sessionError === 'offline' ? () => { setUser(null); setSessionReady(false); setAuthCheckComplete(true); } : undefined} />;
  }

  if (!user && profileUser && profileStatus === 'ready') {
    return (
      <ProfileScreen
        user={profileUser}
        posts={profilePosts}
        replies={profileReplies}
        profileStats={profileStats}
        profileConnectionsBasePath={`/${encodeURIComponent(username)}/connections`}
        isOwnProfile={false}
        showActions={false}
        initialTab={initialTab}
        onTabChange={(tab) => router.push(`/${encodeURIComponent(username)}/${tab}`)}
      />
    );
  }

  if (!user) {
    if (!authCheckComplete && profileStatus === 'loading') return <section className="profile-unavailable" aria-live="polite"><p>Loading profile...</p></section>;
    return <section className="profile-unavailable" aria-live="polite"><p>Profile unavailable.</p></section>;
  }

  const profileHandle = username || user.username;
  const isOwnProfile = profileHandle.toLowerCase() === user.username.toLowerCase();
  const resolvedProfile = isOwnProfile
    ? profileStatus === 'ready'
    : profileStatus === 'ready' && profileUser?.username.toLowerCase() === profileHandle.toLowerCase();
  const profileUnavailable = !resolvedProfile && profileStatus === 'unavailable';
  const profileConnectionsBasePath = `/${encodeURIComponent(isOwnProfile ? user.username : profileHandle)}/connections`;

  return (
    <AppShell
      user={user}
      profileUser={isOwnProfile ? undefined : (profileUser ?? undefined)}
      profilePosts={profilePosts}
      profileReplies={profileReplies}
      profileStats={profileStats}
      profileLikedPosts={likedPosts}
      profileLikedPostsHasMore={likedHasMore}
      profileLikedPostsLoading={likedLoading}
      onLoadMoreProfileLikedPosts={() => { void loadLikedPosts(); }}
      profileConnectionsBasePath={profileConnectionsBasePath}
      onLogout={handleLogout}
      logoutError={logoutError}
      initialScreen="profile"
      profileTab={initialTab}
      onProfileTabChange={(tab) => router.push(`/${encodeURIComponent(profileHandle)}/${tab}`)}
    >
      {resolvedProfile ? undefined : (
        <section className="profile-unavailable" aria-live="polite">
          <p>{profileUnavailable ? 'Profile unavailable.' : 'Loading profile...'}</p>
        </section>
      )}
    </AppShell>
  );
}
