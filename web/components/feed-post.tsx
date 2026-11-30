"use client";

import Link from 'next/link';
import { type MouseEvent, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ProfileCard } from '@/components/profile-card';
import { MentionText } from '@/components/mention-text';
import { PostMediaGallery } from '@/components/post-media-gallery';
import { ActionMenu } from '@/components/action-menu';
import type { Post } from '@/lib/data';
import { getPostPath, getPostPathForPost } from '@/lib/post-path';
import { formatRelativeTime } from '@/lib/time';
import { deletePost, loadAuthSession, setPostLike, setPostSave } from '@/lib/auth';
import { PostLikesModal } from '@/components/post-likes-modal';

type FeedPostProps = {
  post: Post;
  onReply?: (post: Post) => void;
  onQuote?: (post: Post) => void;
  onPostUpdated?: (post: Post) => void;
  onPostDeleted?: (post: Post) => void;
  onReactionError?: (message: string) => void;
  truncateBody?: boolean;
  truncateQuotedPost?: boolean;
  threadDepth?: number;
  replyContext?: string;
};

export function FeedPost({ post, onReply, onQuote, onPostUpdated, onPostDeleted, onReactionError, truncateBody = true, truncateQuotedPost = true, threadDepth, replyContext }: FeedPostProps) {
  const router = useRouter();
  const bodyRef = useRef<HTMLParagraphElement | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [bodyOverflows, setBodyOverflows] = useState(false);
  const [reactionPost, setReactionPost] = useState(post);
  const [reactionBusy, setReactionBusy] = useState(false);
  const [likesOpen, setLikesOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [deleteBusy, setDeleteBusy] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const postPath = getPostPathForPost(post);
  const shouldClampBody = !isExpanded;
  const session = loadAuthSession();
  const isOwnPost = Boolean(session?.user.username && session.user.username.toLowerCase() === post.handle.replace('@', '').toLowerCase());

  useEffect(() => {
    setReactionPost(post);
  }, [post]);

  async function toggleReaction(kind: 'like' | 'save') {
    const session = loadAuthSession();
    if (!session || reactionBusy) return;
    const currentValue = kind === 'like' ? reactionPost.isLiked : reactionPost.isSaved;
    const nextValue = !currentValue;
    const optimistic = {
      ...reactionPost,
      ...(kind === 'like'
        ? { isLiked: nextValue, likeCount: Math.max(0, reactionPost.likeCount + (nextValue ? 1 : -1)) }
        : { isSaved: nextValue, savedCount: Math.max(0, reactionPost.savedCount + (nextValue ? 1 : -1)) }),
    };
    setReactionPost(optimistic);
    onPostUpdated?.(optimistic);
    setReactionBusy(true);
    try {
      const result = kind === 'like'
        ? await setPostLike(session.accessToken, reactionPost.id, nextValue)
        : await setPostSave(session.accessToken, reactionPost.id, nextValue);
      const confirmed = kind === 'like'
        ? { ...reactionPost, isLiked: result.liked, likeCount: result.like_count }
        : { ...reactionPost, isSaved: result.saved, savedCount: result.saved_count };
      setReactionPost(confirmed);
      onPostUpdated?.(confirmed);
    } catch (error) {
      setReactionPost(reactionPost);
      onPostUpdated?.(reactionPost);
      onReactionError?.(error instanceof Error ? error.message : `Could not update ${kind}.`);
    } finally {
      setReactionBusy(false);
    }
  }

  useLayoutEffect(() => {
    const body = bodyRef.current;
    if (!body) return;

    const measureBody = () => {
      const lineHeight = Number.parseFloat(window.getComputedStyle(body).lineHeight);
      const maxCollapsedHeight = Number.isFinite(lineHeight) ? lineHeight * 4 : 0;
      setBodyOverflows(maxCollapsedHeight > 0 && body.scrollHeight > maxCollapsedHeight + 1);
    };

    measureBody();

    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(measureBody);
    observer.observe(body);
    return () => observer.disconnect();
  }, [post.text]);

  function handleCardClick(event: MouseEvent<HTMLElement>) {
    if ((event.target as HTMLElement).closest('a, button')) return;

    router.push(postPath);
  }

  async function handleDelete() {
    if (!session || deleteBusy || !isOwnPost) return;
    if (!window.confirm('Delete this post? This cannot be undone.')) return;
    setDeleteBusy(true);
    try {
      await deletePost(session.accessToken, post.id);
      onPostDeleted?.(post);
    } catch (error) {
      onReactionError?.(error instanceof Error ? error.message : 'Could not delete post.');
    } finally {
      setDeleteBusy(false);
    }
  }

  return (
    <>
    <article
      className={`feed-post feed-post-clickable${threadDepth !== undefined ? ' feed-post-threaded' : ''}`}
      onClick={handleCardClick}
      aria-label={`Open post by ${post.name}`}
    >
      <div className="feed-post-heading">
        <Link className="feed-post-profile-link" href={`/${post.handle.replace('@', '')}`} aria-label={`Open ${post.name} profile`}>
          <ProfileCard name={post.name} handle={post.handle} tone={post.tone} initials={post.initials} imageUrl={post.imageUrl} showProfessionalBadge={post.showProfessionalBadge} />
        </Link>
        <div className="feed-post-options" aria-label="Post actions">
          <button className="icon-button feed-post-share" type="button" aria-label="Share post">
            <i className="fa-solid fa-share-nodes" aria-hidden="true" />
          </button>
          <button ref={menuButtonRef} className="icon-button feed-post-more" type="button" aria-label="Post options" aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}>
            <i className="fa-solid fa-ellipsis-vertical" aria-hidden="true" />
          </button>
          <ActionMenu
            open={menuOpen}
            anchorRef={menuButtonRef}
            items={isOwnPost ? [{ label: 'Delete post', icon: 'fa-trash', disabled: deleteBusy, onClick: () => { void handleDelete(); } }] : undefined}
            onClose={() => setMenuOpen(false)}
          />
        </div>
      </div>
      <div className="feed-post-date">
        <small>{formatRelativeTime(post.createdAt)}</small>
      </div>
      {replyContext && <p className="feed-post-reply-context">Replying to {replyContext}</p>}
      <p ref={bodyRef} className={`feed-post-body${shouldClampBody ? ' feed-post-body-clamped' : ''}`}><MentionText>{post.text}</MentionText></p>
      <PostMediaGallery urls={post.media ?? []} authorName={post.name} />
      {post.quotedPost && (
        (() => {
          const quotedPost = post.quotedPost;
          const quotedPostPath = quotedPost.authorUsername && quotedPost.publicId
            ? getPostPath(quotedPost.authorUsername, quotedPost.slug ?? '', quotedPost.publicId)
            : null;
          const quoteContent = (
            <div className={`feed-post-quote${quotedPost.unavailable ? ' feed-post-quote-unavailable' : ''}`}>
              {quotedPost.authorUsername ? (
                <ProfileCard
                  name={quotedPost.authorDisplayName || `@${quotedPost.authorUsername}`}
                  handle={`@${quotedPost.authorUsername}`}
                  tone="mint"
                  imageUrl={quotedPost.imageUrl}
                  showProfessionalBadge={quotedPost.showProfessionalBadge}
                />
              ) : (
                <strong>Original post unavailable</strong>
              )}
              <p className={`feed-post-quote-body${truncateQuotedPost ? ' feed-post-quote-body-clamped' : ''}`}><MentionText>{quotedPost.content}</MentionText></p>
              <PostMediaGallery urls={quotedPost.media ?? []} authorName={quotedPost.authorDisplayName || quotedPost.authorUsername || 'Original'} />
              {truncateQuotedPost && <span className="feed-post-quote-more">...</span>}
            </div>
          );

          return quotedPostPath ? (
            <Link className="feed-post-quote-link" href={quotedPostPath} aria-label={`Open quoted post by ${quotedPost.authorUsername}`}>
              {quoteContent}
            </Link>
          ) : quoteContent;
        })()
      )}
      {bodyOverflows && !isExpanded && (
        <button
          className="feed-post-show-more"
          type="button"
          onClick={() => setIsExpanded(true)}
          aria-label={`Show full post text by ${post.name}`}
        >
          Show more...
        </button>
      )}
      <div className="feed-post-actions">
        <button type="button" aria-label={`Comment (${reactionPost.replies})`} onClick={() => onReply?.(reactionPost)}>
          <i className="fa-regular fa-comment" aria-hidden="true" />
          <span>{reactionPost.replies}</span>
        </button>
        <button type="button" aria-label={`Quote (${reactionPost.quotes})`} onClick={() => onQuote?.(reactionPost)}>
          <i className="fa-solid fa-quote-right" aria-hidden="true" />
          <span>{reactionPost.quotes}</span>
        </button>
        <>
            <span className="feed-post-action-group">
              <button className={reactionPost.isLiked ? 'feed-post-action-active' : ''} type="button" aria-label={reactionPost.isLiked ? 'Unlike post' : 'Like post'} aria-pressed={reactionPost.isLiked} disabled={reactionBusy} onClick={() => { void toggleReaction('like'); }}>
                <i className={reactionPost.isLiked ? 'fa-solid fa-heart' : 'fa-regular fa-heart'} aria-hidden="true" />
              </button>
              <button className="feed-post-count" type="button" aria-label={`View ${reactionPost.likeCount} likes`} onClick={() => setLikesOpen(true)}>{reactionPost.likeCount}</button>
            </span>
            <span className="feed-post-action-group feed-post-save-count">
              <button className={reactionPost.isSaved ? 'feed-post-action-active' : ''} type="button" aria-label={reactionPost.isSaved ? 'Remove from saved' : 'Save post'} aria-pressed={reactionPost.isSaved} disabled={reactionBusy} onClick={() => { void toggleReaction('save'); }}>
                <i className={reactionPost.isSaved ? 'fa-solid fa-star' : 'fa-regular fa-star'} aria-hidden="true" />
              </button>
              <span className="feed-post-count" aria-label={`${reactionPost.savedCount} saves`}>{reactionPost.savedCount}</span>
            </span>
        </>
      </div>
    </article>
    {likesOpen && <PostLikesModal postId={reactionPost.id} onClose={() => setLikesOpen(false)} />}
    </>
  );
}
