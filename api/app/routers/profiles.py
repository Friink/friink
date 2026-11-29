from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session
from sqlalchemy import and_, select

from app.config import Settings, get_settings
from app.db import get_session
from app.dependencies.current_user import get_optional_user
from app.models.user import User
from app.models.connection import FollowRequest, FollowRequestStatus
from app.schemas.auth import PublicUserResponse
from app.schemas.posts import FeedPageResponse
from app.services.auth import get_user_by_username
from app.services.blocking import is_blocked
from app.services.posts import get_user_posts, get_user_replies
from app.services.profile_media import profile_picture_url_for

router = APIRouter(prefix="/profiles", tags=["profiles"])


def _can_view_content(profile: User, viewer: User | None, session: Session) -> bool:
    if not profile.is_private or (viewer and viewer.id == profile.id):
        return True
    if not viewer:
        return False
    return session.execute(
        select(FollowRequest.id).where(
            and_(
                FollowRequest.requester_id == viewer.id,
                FollowRequest.recipient_id == profile.id,
                FollowRequest.status == FollowRequestStatus.accepted,
            )
        )
    ).scalar_one_or_none() is not None


def _public_profile_response(user: User, viewer: User | None, session: Session, settings: Settings) -> PublicUserResponse:
    can_view_content = _can_view_content(user, viewer, session)
    return PublicUserResponse(
        id=user.public_id,
        username=user.username,
        display_name=user.display_name,
        about=user.about if can_view_content or not user.is_private else None,
        profile_picture_url=profile_picture_url_for(user, settings),
        profile_picture_updated_at=user.profile_picture_updated_at,
        is_private=user.is_private,
        likes_visible=user.likes_visible,
        show_professional_badge=user.show_professional_badge,
        can_view_content=can_view_content,
    )


async def _get_visible_profile(username: str, viewer: User | None, session: Session) -> User:
    profile = await get_user_by_username(session, username)
    if not profile or profile.lifecycle_status != "active":
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Profile unavailable.")
    if viewer and viewer.id != profile.id and is_blocked(session, viewer.id, profile.id):
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Profile unavailable.")
    return profile


@router.get("/{username}", response_model=PublicUserResponse)
async def get_public_profile(
    username: str,
    viewer: User | None = Depends(get_optional_user),
    session: Session = Depends(get_session),
    settings: Settings = Depends(get_settings),
) -> PublicUserResponse:
    profile = await _get_visible_profile(username, viewer, session)
    return _public_profile_response(profile, viewer, session, settings)


@router.get("/{username}/posts", response_model=FeedPageResponse)
async def get_public_profile_posts(
    username: str,
    cursor: str | None = None,
    limit: int = Query(default=20, ge=1, le=100),
    viewer: User | None = Depends(get_optional_user),
    session: Session = Depends(get_session),
) -> FeedPageResponse:
    profile = await _get_visible_profile(username, viewer, session)
    return await get_user_posts(session, profile.username, limit=limit, cursor=cursor, viewer=viewer)


@router.get("/{username}/replies", response_model=FeedPageResponse)
async def get_public_profile_replies(
    username: str,
    cursor: str | None = None,
    limit: int = Query(default=20, ge=1, le=100),
    viewer: User | None = Depends(get_optional_user),
    session: Session = Depends(get_session),
) -> FeedPageResponse:
    profile = await _get_visible_profile(username, viewer, session)
    return await get_user_replies(session, profile.username, limit=limit, cursor=cursor, viewer=viewer)
