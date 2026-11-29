"use client";

import { useEffect, useRef, useState } from 'react';
import { PageSurface } from '@/components/page-surface';
import { ProfileCard } from '@/components/profile-card';
import { FeedPost } from '@/components/feed-post';
import { Tabs } from '@/components/tabs';
import type { AuthUser } from '@/lib/auth';
import type { Post } from '@/lib/data';

type ProfileScreenProps = {
  user: AuthUser;
  posts: Post[];
  replies?: Post[];
  likedPosts?: Post[];
  likedPostsHasMore?: boolean;
  likedPostsLoading?: boolean;
  onLoadMoreLikedPosts?: () => void;
  profileStats?: { followers: number; following: number } | null;
  profileConnectionsBasePath?: string;
  isOwnProfile?: boolean;
  onReply?: (post: Post) => void;
  onQuote?: (post: Post) => void;
  onPostUpdated?: (post: Post) => void;
  onPostDeleted?: (post: Post) => void;
  onReactionError?: (message: string) => void;
  onEditProfile?: () => void;
  onMessage?: () => void;
  connectionState?: 'self' | 'none' | 'requested' | 'following';
  connectionActionBusy?: boolean;
  onFollow?: () => void;
  onCancelRequest?: () => void;
  onUnfollow?: () => void;
  initialTab?: ProfileTab;
  onTabChange?: (tab: ProfileTab) => void;
  showActions?: boolean;
};

export type ProfileTab = 'posts' | 'replies' | 'likes';

const profileTabs: { id: ProfileTab; label: string }[] = [
  { id: 'posts', label: 'Posts' },
  { id: 'replies', label: 'Replies' },
  { id: 'likes', label: 'Likes' },
];

function getInitials(value: string) {
  return (
    value
      .replace(/[^A-Za-z0-9]+/g, ' ')
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join('')
      .slice(0, 2) || 'FR'
  );
}

export function ProfileScreen({
  user,
  posts,
  replies = [],
  likedPosts = [],
  likedPostsHasMore = false,
  likedPostsLoading = false,
  onLoadMoreLikedPosts,
  profileStats = null,
  profileConnectionsBasePath,
  isOwnProfile = true,
  onReply,
  onQuote,
  onPostUpdated,
  onPostDeleted,
  onReactionError,
  onEditProfile,
  onMessage,
  connectionState = isOwnProfile ? 'self' : 'none',
  connectionActionBusy = false,
  onFollow,
  onCancelRequest,
  onUnfollow,
  initialTab = 'posts',
  onTabChange,
  showActions = true,
}: ProfileScreenProps) {
  const connectionsBasePath = profileConnectionsBasePath ?? `/${encodeURIComponent(user.username)}/connections`;
  const [activeTab, setActiveTab] = useState<ProfileTab>(initialTab);
  const likesLoadMoreRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => setActiveTab(initialTab), [initialTab]);
  useEffect(() => {
    if (activeTab !== 'likes' || !likedPostsHasMore || likedPostsLoading || !likesLoadMoreRef.current || !onLoadMoreLikedPosts) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) onLoadMoreLikedPosts(); }, { rootMargin: '240px' });
    observer.observe(likesLoadMoreRef.current);
    return () => observer.disconnect();
  }, [activeTab, likedPostsHasMore, likedPostsLoading, onLoadMoreLikedPosts]);
  const showLikesTab = isOwnProfile || (user.likesVisible && user.canViewContent !== false);
  const visibleProfileTabs = showLikesTab ? profileTabs : profileTabs.filter((tab) => tab.id !== 'likes');
  const aboutText = user.about?.trim();
  const action = getConnectionAction(connectionState, { onFollow, onCancelRequest, onUnfollow });

  return (
    <PageSurface className="profile-screen">
      <section className="profile-summary" aria-label="Profile summary">
        <div className="profile-intro">
          <ProfileCard
            name={user.name}
            handle={`@${user.username}`}
            tone="mint"
            initials={getInitials(user.name)}
            imageUrl={user.profilePictureUrl}
            showProfessionalBadge={user.showProfessionalBadge}
          />
        </div>

        <p className="profile-bio">
          {aboutText || (isOwnProfile ? 'Add about in settings.' : '')}
        </p>

        <div className="profile-meta-row">
          <div className="profile-stats" aria-label="Profile statistics">
            <a href={`${connectionsBasePath}/following`}>
              <strong>{profileStats?.following ?? '—'}</strong> following
            </a>
            <a href={`${connectionsBasePath}/followers`}>
              <strong>{profileStats?.followers ?? '—'}</strong> followers
            </a>
          </div>

          {showActions && <div className="profile-actions">
            {isOwnProfile ? (
              <button className="button-primary profile-action-edit" type="button" aria-label="Edit profile" onClick={onEditProfile}>
                <i className="fa-regular fa-pen-to-square" aria-hidden="true" />
                <span>Edit</span>
              </button>
            ) : (
              <>
                {action && (
                  <button
                    className="button-primary profile-connection-action"
                    type="button"
                    onClick={action.onClick}
                    disabled={connectionActionBusy}
                    aria-label={action.ariaLabel}
                  >
                    <i className={action.icon} aria-hidden="true" />
                    <span>{connectionActionBusy ? 'Updating' : action.label}</span>
                  </button>
                )}
                <button className="button-primary icon-button" type="button" aria-label="Message user" onClick={onMessage}>
                  <i className="fa-regular fa-paper-plane" aria-hidden="true" />
                </button>
              </>
            )}
          </div>}
        </div>
      </section>

      {user.canViewContent === false ? (
        <div className="profile-empty">
          <i className="fa-solid fa-lock" aria-hidden="true" />
          <p>This profile is private.</p>
        </div>
      ) : <Tabs
        tabs={visibleProfileTabs}
        activeId={activeTab}
        onChange={(id) => {
          const tab = id as ProfileTab;
          setActiveTab(tab);
          onTabChange?.(tab);
        }}
        ariaLabel="Profile tabs"
        className="section-tabs"
      />}

      {user.canViewContent !== false && <div className="profile-feed">
        {activeTab === 'posts' && posts.length > 0 ? (
          posts.map((post) => <FeedPost key={post.id} post={post} onReply={onReply} onQuote={onQuote} onPostUpdated={onPostUpdated} onPostDeleted={onPostDeleted} onReactionError={onReactionError} />)
        ) : activeTab === 'replies' && replies.length > 0 ? (
          replies.map((reply) => <FeedPost key={reply.id} post={reply} onReply={onReply} onQuote={onQuote} onPostUpdated={onPostUpdated} onPostDeleted={onPostDeleted} onReactionError={onReactionError} />)
        ) : activeTab === 'likes' && showLikesTab && likedPosts.length > 0 ? (
          likedPosts.map((post) => <FeedPost key={post.id} post={post} onReply={onReply} onQuote={onQuote} onPostUpdated={onPostUpdated} onPostDeleted={onPostDeleted} onReactionError={onReactionError} />)
        ) : activeTab === 'likes' && !showLikesTab ? (
          <div className="profile-empty">
            <i className="fa-regular fa-heart" aria-hidden="true" />
            <p>Likes are hidden.</p>
          </div>
        ) : (
          <div className="profile-empty">
            <i className="fa-regular fa-comment" aria-hidden="true" />
            <p>Nothing here yet.</p>
          </div>
        )}
        {activeTab === 'likes' && showLikesTab && likedPostsHasMore && <div ref={likesLoadMoreRef} className="profile-likes-load-more" aria-live="polite">{likedPostsLoading ? 'Loading more likes…' : null}</div>}
      </div>}
    </PageSurface>
  );
}

function getConnectionAction(
  state: 'self' | 'none' | 'requested' | 'following',
  handlers: Pick<ProfileScreenProps, 'onFollow' | 'onCancelRequest' | 'onUnfollow'>,
) {
  if (state === 'none') {
    return {
      label: 'Follow',
      ariaLabel: 'Send follow request',
      icon: 'fa-solid fa-user-plus',
      onClick: handlers.onFollow,
    };
  }
  if (state === 'requested') {
    return {
      label: 'Cancel request',
      ariaLabel: 'Cancel follow request',
      icon: 'fa-solid fa-user-clock',
      onClick: handlers.onCancelRequest,
    };
  }
  if (state === 'following') {
    return {
      label: 'Following',
      ariaLabel: 'Unfollow user',
      icon: 'fa-solid fa-user-check',
      onClick: handlers.onUnfollow,
    };
  }
  return null;
}
