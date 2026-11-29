import uuid
from datetime import date

from fastapi.testclient import TestClient
from sqlalchemy import delete

from api.index import app
from app.config import Settings, get_settings
from app.db import get_session_factory
from app.models.user import User
from app.services.security import hash_password


def test_public_profile_identity_does_not_require_authentication() -> None:
    suffix = uuid.uuid4().hex[:8]
    username = f"public_profile_{suffix}"
    user_id = uuid.uuid4()
    client = TestClient(app)
    app.dependency_overrides[get_settings] = lambda: Settings(
        _env_file=None,
        JWT_SECRET_KEY="public-profile-test-secret",
        ENVIRONMENT="development",
        OTP_ENABLED=False,
    )
    try:
        with get_session_factory()() as session:
            session.add(
                User(
                    id=user_id,
                    email=f"{username}@example.com",
                    username=username,
                    username_key=username.casefold(),
                    display_name="Public Profile",
                    about="Visible to visitors.",
                    password_hash=hash_password("Strong-pass9!"),
                    date_of_birth=date(1990, 1, 1),
                    is_verified=True,
                )
            )
            session.commit()

        response = client.get(f"/profiles/{username}")
        assert response.status_code == 200, response.text
        body = response.json()
        assert body["username"] == username
        assert body["display_name"] == "Public Profile"
        assert body["about"] == "Visible to visitors."

        unavailable = client.get(f"/profiles/does-not-exist-{suffix}")
        assert unavailable.status_code == 404
        assert unavailable.json()["detail"] == "Profile unavailable."
    finally:
        app.dependency_overrides.pop(get_settings, None)
        with get_session_factory()() as session:
            session.execute(delete(User).where(User.id == user_id))
            session.commit()
