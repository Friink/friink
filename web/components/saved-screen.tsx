"use client";

import { useEffect, useRef, useState } from 'react';
import { FeedPost } from '@/components/feed-post';
import { PageSurface } from '@/components/page-surface';
import { listSavedPosts, loadAuthSession, type ApiPost } from '@/lib/auth';
import type { Post } from '@/lib/data';

type SavedScreenProps = {
  posts: Post[];
  onReply?: (post: Post) => void;
  onQuote?: (post: Post) => void;
  onPostUpdated?: (post: Post) => void;
  onPostDeleted?: (post: Post) => void;
  onReactionError?: (message: string) => void;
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

export function SavedScreen({ posts, onReply, onQuote, onPostUpdated, onPostDeleted, onReactionError }: SavedScreenProps) {
  const [savedPosts, setSavedPosts] = useState<Post[]>(posts.filter((post) => post.isSaved));
  const [cursor, setCursor] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(true);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [retryFromStart, setRetryFromStart] = useState(true);
  const requestInFlight = useRef(false);
  const loadMoreRef = useRef<HTMLDivElement | null>(null);
  const loadRef = useRef<(reset?: boolean) => Promise<void>>(async () => undefined);

  async function load(reset = false) {
    if (requestInFlight.current) return;
    const session = loadAuthSession();
    if (!session) {
      setRetryFromStart(reset);
      setLoadError('Your session is unavailable. Try again to reload saved posts.');
      setLoading(false);
      return;
    }
    requestInFlight.current = true;
    setRetryFromStart(reset);
    setLoadError(null);
    setLoading(true);
    try {
      const page = await listSavedPosts(session.accessToken, reset ? null : cursor);
      const incoming = page.items.map(mapApiPost);
      setSavedPosts((current) => reset ? incoming : [...current, ...incoming.filter((item) => !current.some((old) => old.id === item.id))]);
      setHasLoaded(true);
      setCursor(page.next_cursor);
      setHasMore(page.has_more);
    } catch {
      setRetryFromStart(reset);
      setLoadError('Couldn’t load saved posts. Check your connection and try again.');
    } finally {
      requestInFlight.current = false;
      setLoading(false);
    }
  }

  loadRef.current = load;

  useEffect(() => { void loadRef.current(true); }, []);
  useEffect(() => {
    if (!hasMore || !cursor || loadError || !loadMoreRef.current) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) void loadRef.current(); }, { rootMargin: '240px' });
    observer.observe(loadMoreRef.current);
    return () => observer.disconnect();
  }, [cursor, hasMore, loading, loadError]);

  function handleUpdated(post: Post) {
    setSavedPosts((current) => post.isSaved ? current.map((item) => item.id === post.id ? post : item) : current.filter((item) => item.id !== post.id));
    onPostUpdated?.(post);
  }

  const showLoading = loading || (!hasLoaded && !loadError);

  return (
    <PageSurface className="saved-feed" variant="list">
      <div className="saved-list">
        {loadError && <SavedLoadError message={loadError} loading={loading} onRetry={() => { void loadRef.current(retryFromStart); }} />}
        {savedPosts.length > 0 ? savedPosts.map((post) => (
          <FeedPost key={post.id} post={post} onReply={onReply} onQuote={onQuote} onPostUpdated={handleUpdated} onPostDeleted={(deleted) => { setSavedPosts((current) => current.filter((item) => item.id !== deleted.id)); onPostDeleted?.(deleted); }} onReactionError={onReactionError} />
        )) : !showLoading && !loadError ? (
          <div className="connections-empty saved-empty">
            <i className="fa-solid fa-star" aria-hidden="true" />
            <p>No saved posts yet.</p>
            <span>Save a post to find it here.</span>
          </div>
        ) : null}
      </div>
      {showLoading && <div className="home-feed-message" role="status">Loading saved posts...</div>}
      {hasMore && <div ref={loadMoreRef} className="saved-load-more" aria-hidden="true" />}
    </PageSurface>
  );
}
