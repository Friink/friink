import uuid

from fastapi import Depends, HTTPException, Request, status
from sqlalchemy.orm import Session

from app.config import Settings, get_settings
from app.db import get_session
from app.models.user import User
from app.services.auth_errors import AuthErrorCode, auth_error_detail
from app.services.better_auth import introspect_better_auth


def require_allowed_origin(request: Request, settings: Settings) -> None:
    """Reject browser cross-site requests while allowing non-browser clients."""
    origin = request.headers.get("origin")
    if not origin:
        return
    allowed_origins = {
        str(settings.frontend_url).rstrip("/"),
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "https://staging.friink.com",
    }
    if origin.rstrip("/") not in allowed_origins:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Request origin is not allowed.")


def _inactive_account_error(user: User) -> HTTPException:
    if user.lifecycle_status == "pending_deletion":
        code = AuthErrorCode.ACCOUNT_PENDING_DELETION
        message = "This account is scheduled for deletion."
    else:
        code = AuthErrorCode.ACCOUNT_DEACTIVATED
        message = "This account has been deactivated."
    return HTTPException(status_code=401, detail=auth_error_detail(message, code))


async def get_current_user(
    request: Request,
    session: Session = Depends(get_session),
    settings: Settings = Depends(get_settings),
) -> User:
    """Resolve the product user from the Better Auth browser session."""
    try:
        identity = await introspect_better_auth(request, settings)
        user = session.get(User, uuid.UUID(identity.id))
    except (HTTPException, ValueError):
        user = None
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=auth_error_detail("Access session is not available.", AuthErrorCode.REFRESH_TOKEN_MISSING),
        )
    if user.lifecycle_status != "active":
        raise _inactive_account_error(user)
    return user


async def get_optional_user(
    request: Request,
    session: Session = Depends(get_session),
    settings: Settings = Depends(get_settings),
) -> User | None:
    """Resolve an optional product user from Better Auth, if available."""
    try:
        identity = await introspect_better_auth(request, settings)
        user = session.get(User, uuid.UUID(identity.id))
    except (HTTPException, ValueError):
        return None
    return user if user and user.lifecycle_status == "active" else None
