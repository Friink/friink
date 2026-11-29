from fastapi import APIRouter, Depends, Request
from sqlalchemy.orm import Session

from app.config import Settings, get_settings
from app.db import get_session
from app.dependencies.current_user import get_current_user
from app.models.user import User
from app.schemas.auth import UpdateSetupRequest, UserResponse
from app.schemas.better_auth import BetterAuthSessionResponse, BetterAuthUserResponse
from app.services.better_auth import introspect_better_auth
from app.services.profile_media import profile_picture_url_for
from app.services.session_ops import commit

router = APIRouter(prefix="/auth", tags=["better-auth-bridge"])


@router.get("/better-session", response_model=BetterAuthSessionResponse)
async def better_auth_session(request: Request, settings: Settings = Depends(get_settings)) -> BetterAuthSessionResponse:
    identity = await introspect_better_auth(request, settings)
    return BetterAuthSessionResponse(
        user=BetterAuthUserResponse(
            id=identity.id,
            email=identity.email,
            name=identity.name,
            username=identity.username,
            email_verified=identity.email_verified,
            onboarding_status=identity.onboarding_status,
        ),
        expires_at=identity.expires_at,
    )


@router.get("/better-me", response_model=UserResponse)
async def better_auth_current_user(
    current_user: User = Depends(get_current_user),
    settings: Settings = Depends(get_settings),
) -> UserResponse:
    """Return the product profile for the authenticated Better Auth session."""
    values = {name: getattr(current_user, name) for name in UserResponse.model_fields if name != "id"}
    values["id"] = current_user.public_id
    return UserResponse.model_validate(values).model_copy(
        update={"profile_picture_url": profile_picture_url_for(current_user, settings)}
    )


@router.patch("/better-me/setup", response_model=UserResponse)
async def update_better_auth_setup(
    payload: UpdateSetupRequest,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session),
    settings: Settings = Depends(get_settings),
) -> UserResponse:
    """Persist optional profile setup progress for the Better Auth session."""
    current_user.setup_step = payload.step
    current_user.setup_completed = payload.completed
    await commit(session)
    values = {name: getattr(current_user, name) for name in UserResponse.model_fields if name != "id"}
    values["id"] = current_user.public_id
    return UserResponse.model_validate(values).model_copy(
        update={"profile_picture_url": profile_picture_url_for(current_user, settings)}
    )
