import re
import uuid
from datetime import date, datetime
from typing import Literal

from pydantic import AliasChoices, BaseModel, EmailStr, Field, field_validator, model_validator

USERNAME_PATTERN = re.compile(r"^[A-Za-z0-9._-]+$")
USERNAME_MIN_LENGTH = 2
USERNAME_MAX_LENGTH = 32
DISPLAY_NAME_MAX_LENGTH = 124
PASSWORD_MAX_BYTES = 72


def validate_password_rules(password: str) -> str:
    if len(password) < 8:
        raise ValueError("Password must be at least 8 characters long.")
    if len(password.encode("utf-8")) > PASSWORD_MAX_BYTES:
        raise ValueError("Password is too long for the password storage format.")
    if any(character.isspace() for character in password):
        raise ValueError("Password must not contain spaces.")
    if not re.search(r"[A-Z]", password):
        raise ValueError("Password must include at least 1 uppercase letter.")
    if not re.search(r"[a-z]", password):
        raise ValueError("Password must include at least 1 lowercase letter.")
    if not re.search(r"\d", password):
        raise ValueError("Password must include at least 1 number.")
    if not re.search(r"[^A-Za-z0-9\s]", password):
        raise ValueError("Password must include at least 1 special character.")
    return password


def validate_username_rules(username: str) -> str:
    username = username.strip()
    if len(username) < USERNAME_MIN_LENGTH:
        raise ValueError("Username must be at least 2 characters long.")
    if len(username) > USERNAME_MAX_LENGTH:
        raise ValueError("Username must be 32 characters or fewer.")
    if not USERNAME_PATTERN.fullmatch(username):
        raise ValueError("Username may contain only letters, numbers, '-', '_', and '.' with no spaces.")
    return username


def normalize_display_name(display_name: str | None) -> str | None:
    normalized = display_name.strip() if display_name is not None else None
    return normalized or None


def validate_minimum_age(date_of_birth: date, minimum_age: int = 13, today: date | None = None) -> date:
    today = today or date.today()
    age = today.year - date_of_birth.year - ((today.month, today.day) < (date_of_birth.month, date_of_birth.day))
    if age < minimum_age:
        raise ValueError("User must be at least 13 years old.")
    return date_of_birth


class SignupRequest(BaseModel):
    email: EmailStr
    username: str = Field(min_length=USERNAME_MIN_LENGTH, max_length=USERNAME_MAX_LENGTH)
    display_name: str | None = Field(default=None, max_length=DISPLAY_NAME_MAX_LENGTH)
    password: str
    date_of_birth: date
    location: str | None = Field(default=None, max_length=255)

    @field_validator("password")
    @classmethod
    def validate_password(cls, password: str) -> str:
        return validate_password_rules(password)

    @field_validator("username", mode="before")
    @classmethod
    def validate_username(cls, username: str) -> str:
        return validate_username_rules(username)

    @field_validator("display_name", mode="before")
    @classmethod
    def normalize_name(cls, display_name: str | None) -> str | None:
        return normalize_display_name(display_name)

    @field_validator("date_of_birth")
    @classmethod
    def validate_age(cls, date_of_birth: date) -> date:
        return validate_minimum_age(date_of_birth)


class SignupStartResponse(BaseModel):
    accepted: bool = True
    verification_required: bool
    reservation_token: str = ""
    message: str
    existing_account: bool = False


class SignupEmailStartRequest(BaseModel):
    email: EmailStr


class SignupEmailVerifyResponse(BaseModel):
    verified: bool = True


class SignupVerifyRequest(BaseModel):
    reservation_token: str = Field(min_length=32, max_length=128)
    otp: str = Field(min_length=6, max_length=6)


class SignupCompleteRequest(SignupRequest):
    reservation_token: str = Field(min_length=32, max_length=128)


class LoginRequest(BaseModel):
    identifier: str = Field(
        min_length=1,
        max_length=320,
        validation_alias=AliasChoices("identifier", "email"),
    )
    password: str


class LoginLinkConsumeRequest(BaseModel):
    token: str = Field(min_length=32, max_length=256)


class LoginChallengeResponse(BaseModel):
    challenge_required: bool = True
    challenge_token: str | None = Field(default=None, min_length=32, max_length=128)
    message: str


class LifecycleChallengeResponse(LoginChallengeResponse):
    lifecycle_status: Literal["deactivated", "pending_deletion"]


class LifecycleActionRequest(BaseModel):
    current_password: str = Field(min_length=1)


class LifecycleDeleteConfirmRequest(BaseModel):
    challenge_token: str = Field(min_length=32, max_length=128)
    otp: str = Field(min_length=6, max_length=6)


class LoginVerifyRequest(BaseModel):
    challenge_token: str = Field(min_length=32, max_length=128)
    otp: str = Field(min_length=6, max_length=6)


class LoginApprovalResponse(BaseModel):
    challenge_id: uuid.UUID
    device_label: str
    browser: str | None
    created_at: datetime
    expires_at: datetime


class LoginApprovalStatusResponse(BaseModel):
    status: Literal["pending", "approved", "otp_verified", "denied", "expired"]


class LoginApprovalActionRequest(BaseModel):
    challenge_id: uuid.UUID


class EmailChangeStartRequest(BaseModel):
    email: EmailStr
    current_password: str = Field(min_length=1)


class EmailChangeStartResponse(BaseModel):
    accepted: bool = True
    verification_required: bool = True
    challenge_token: str | None = Field(default=None, min_length=32, max_length=128)
    message: str


class EmailChangeVerifyRequest(BaseModel):
    challenge_token: str = Field(min_length=32, max_length=128)
    otp: str = Field(min_length=6, max_length=6)


class UpdateCurrentUserRequest(BaseModel):
    username: str | None = Field(default=None, min_length=USERNAME_MIN_LENGTH, max_length=USERNAME_MAX_LENGTH)
    email: EmailStr | None = None
    display_name: str | None = Field(default=None, max_length=DISPLAY_NAME_MAX_LENGTH)
    about: str | None = Field(default=None, max_length=256)
    location: str | None = Field(default=None, max_length=255)
    use_intent: Literal["professional", "personal"] | None = None
    show_professional_badge: bool | None = None
    date_of_birth: date | None = None
    is_private: bool | None = None
    likes_visible: bool | None = None

    @field_validator("username", mode="before")
    @classmethod
    def validate_username(cls, username: str | None) -> str | None:
        if username is None:
            return username
        return validate_username_rules(username)

    @field_validator("display_name", mode="before")
    @classmethod
    def normalize_name(cls, display_name: str | None) -> str | None:
        return normalize_display_name(display_name)

    @field_validator("date_of_birth")
    @classmethod
    def validate_age(cls, date_of_birth: date | None) -> date | None:
        return validate_minimum_age(date_of_birth) if date_of_birth is not None else None


class ChangePasswordRequest(BaseModel):
    current_password: str = Field(min_length=1)
    new_password: str
    confirm_password: str

    @field_validator("new_password")
    @classmethod
    def validate_new_password(cls, password: str) -> str:
        return validate_password_rules(password)

    @model_validator(mode="after")
    def validate_confirmation(self) -> "ChangePasswordRequest":
        if self.new_password != self.confirm_password:
            raise ValueError("New passwords do not match.")
        return self


class UsernameAvailabilityResponse(BaseModel):
    username: str
    available: bool


class PasswordResetStartRequest(BaseModel):
    email: EmailStr


class PasswordResetConfirmRequest(BaseModel):
    token: str = Field(min_length=32, max_length=256)
    new_password: str

    @field_validator("new_password")
    @classmethod
    def validate_new_password(cls, password: str) -> str:
        return validate_password_rules(password)


class UpdateSetupRequest(BaseModel):
    step: int = Field(ge=1, le=3)
    completed: bool = False


class UserResponse(BaseModel):
    id: str
    email: EmailStr
    username: str
    display_name: str | None
    about: str | None
    date_of_birth: date
    profile_picture_url: str | None
    profile_picture_updated_at: datetime | None
    setup_step: int
    setup_completed: bool
    is_private: bool
    likes_visible: bool
    is_verified: bool
    is_staff: bool
    location: str | None
    account_region: str | None
    use_intent: Literal["professional", "personal"] | None
    show_professional_badge: bool
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}


class PublicUserResponse(BaseModel):
    id: str
    username: str
    display_name: str | None
    about: str | None
    profile_picture_url: str | None
    profile_picture_updated_at: datetime | None
    is_private: bool
    likes_visible: bool
    show_professional_badge: bool
    can_view_content: bool = True

    model_config = {"from_attributes": True}


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse
    account_slot: str | None = None


class RefreshResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    account_slot: str | None = None


class SessionStatusResponse(BaseModel):
    authenticated: bool = True
    account_slot: str
    user_id: str


class AccountSummaryResponse(BaseModel):
    account_slot: str
    username: str
    display_name: str | None
    profile_picture_url: str | None
    active: bool
    available: bool = True
    last_used_at: datetime
    show_professional_badge: bool = False


class AccountSwitchRequest(BaseModel):
    account_slot: str = Field(min_length=32, max_length=128)


class AccountAddAvailabilityResponse(BaseModel):
    allowed: bool
    switcher_enabled: bool


class AccountDiscoveryResponse(BaseModel):
    accounts: list[AccountSummaryResponse]
    allowed: bool
    switcher_enabled: bool


class AuthSessionResponse(BaseModel):
    id: uuid.UUID
    device_label: str
    browser: str | None
    operating_system: str | None
    created_at: datetime
    last_active_at: datetime
    current: bool


class ProfilePictureUploadUrlRequest(BaseModel):
    content_type: str = Field(min_length=1, max_length=100)


class ProfilePictureUploadUrlResponse(BaseModel):
    upload_url: str
    public_url: str
    object_key: str


class ProfilePictureConfirmRequest(BaseModel):
    object_key: str = Field(min_length=1, max_length=512)


class ProfilePictureConfirmResponse(BaseModel):
    profile_picture_url: str
    profile_picture_updated_at: datetime
