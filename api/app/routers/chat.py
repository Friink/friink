import uuid

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from app.config import get_settings
from app.db import get_session
from app.models.user import User
from app.dependencies.current_user import get_current_user
from app.schemas.chat import ChatContextResponse, ChatEligibilityResponse, ChatMediaCleanupRequest, ChatMediaConfirmRequest, ChatMediaConfirmResponse, ChatMediaUploadUrlItem, ChatMediaUploadUrlRequest, ChatMediaUploadUrlResponse, ChatPeopleResponse, ChatReadResponse, ConversationListResponse, ConversationResponse, CreateGroupConversationRequest, GroupConversationResponse, GroupMemberChangeRequest, GroupMemberRoleRequest, MessagePageResponse, MessageResponse, ReadReceiptPreferenceResponse, SendMessageRequest
from app.services.chat import accept_request, add_group_members, create_group_conversation, get_chat_context, get_chat_context_by_id, get_chat_eligibility, list_conversations, list_messages, mark_messages_read, reject_request, remove_group_member, search_chat_people, send_message, send_message_to_user, set_conversation_setting, set_group_member_role, set_read_receipts_enabled
from app.services.post_media import CHAT_MEDIA_PREFIX, PostMediaObjectError, PostMediaStorageNotConfiguredError, PostMediaStorageService

router = APIRouter(prefix="/chat", tags=["chat"])


@router.post("/media/upload-url", response_model=ChatMediaUploadUrlResponse)
async def create_chat_media_upload_urls(payload: ChatMediaUploadUrlRequest, current_user: User = Depends(get_current_user)) -> ChatMediaUploadUrlResponse:
    storage = PostMediaStorageService(get_settings())
    try:
        items = [storage.create_upload(current_user.id, CHAT_MEDIA_PREFIX) for _ in range(payload.count)]
    except PostMediaStorageNotConfiguredError as exc:
        raise HTTPException(status_code=status.HTTP_503_SERVICE_UNAVAILABLE, detail="Chat media storage is not configured.") from exc
    return ChatMediaUploadUrlResponse(items=[ChatMediaUploadUrlItem(upload_url=item.upload_url, public_url=item.public_url, object_key=item.object_key) for item in items])


@router.post("/media/confirm", response_model=ChatMediaConfirmResponse)
async def confirm_chat_media_upload(payload: ChatMediaConfirmRequest, current_user: User = Depends(get_current_user)) -> ChatMediaConfirmResponse:
    storage = PostMediaStorageService(get_settings())
    try:
        storage.confirm(payload.object_key, current_user.id, CHAT_MEDIA_PREFIX)
    except ValueError as exc:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="The chat-media object key is invalid.") from exc
    except PostMediaStorageNotConfiguredError as exc:
        raise HTTPException(status_code=status.HTTP_503_SERVICE_UNAVAILABLE, detail="Chat media storage is not configured.") from exc
    return ChatMediaConfirmResponse(object_key=payload.object_key, public_url=storage.public_url(payload.object_key))


@router.post("/media/cleanup", status_code=status.HTTP_204_NO_CONTENT)
async def cleanup_chat_media_uploads(payload: ChatMediaCleanupRequest, current_user: User = Depends(get_current_user)) -> None:
    storage = PostMediaStorageService(get_settings())
    for object_key in payload.storage_keys:
        try:
            storage.delete(object_key, current_user.id, CHAT_MEDIA_PREFIX)
        except (ValueError, PostMediaStorageNotConfiguredError, PostMediaObjectError) as exc:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="A chat-media object could not be removed.") from exc


@router.patch("/preferences/read-receipts", response_model=ReadReceiptPreferenceResponse)
async def update_read_receipt_preference(enabled: bool = Query(...), current_user: User = Depends(get_current_user), session: Session = Depends(get_session)) -> ReadReceiptPreferenceResponse:
    return await set_read_receipts_enabled(session, current_user, enabled)


@router.get("/preferences/read-receipts", response_model=ReadReceiptPreferenceResponse)
async def read_read_receipt_preference(current_user: User = Depends(get_current_user)) -> ReadReceiptPreferenceResponse:
    return ReadReceiptPreferenceResponse(read_receipts_enabled=current_user.read_receipts_enabled)


@router.get("/conversations", response_model=ConversationListResponse)
async def conversations(current_user: User = Depends(get_current_user), session: Session = Depends(get_session)) -> ConversationListResponse:
    return await list_conversations(session, current_user)


@router.get("/people", response_model=ChatPeopleResponse)
async def chat_people(query: str = Query(min_length=2, max_length=80), current_user: User = Depends(get_current_user), session: Session = Depends(get_session)) -> ChatPeopleResponse:
    return await search_chat_people(session, current_user, query)


@router.get("/people/{username}/eligibility", response_model=ChatEligibilityResponse)
async def chat_eligibility(username: str, current_user: User = Depends(get_current_user), session: Session = Depends(get_session)) -> ChatEligibilityResponse:
    return await get_chat_eligibility(session, current_user, username)


@router.post("/groups", response_model=GroupConversationResponse, status_code=status.HTTP_201_CREATED)
async def create_group(payload: CreateGroupConversationRequest, current_user: User = Depends(get_current_user), session: Session = Depends(get_session)) -> GroupConversationResponse:
    return await create_group_conversation(session, current_user, payload.member_usernames)


@router.post("/conversations/{conversation_id}/members", response_model=GroupConversationResponse)
async def add_group_members_route(conversation_id: uuid.UUID, payload: GroupMemberChangeRequest, current_user: User = Depends(get_current_user), session: Session = Depends(get_session)) -> GroupConversationResponse:
    return await add_group_members(session, current_user, conversation_id, payload.usernames)


@router.delete("/conversations/{conversation_id}/members/{username}", response_model=GroupConversationResponse)
async def remove_group_member_route(conversation_id: uuid.UUID, username: str, current_user: User = Depends(get_current_user), session: Session = Depends(get_session)) -> GroupConversationResponse:
    return await remove_group_member(session, current_user, conversation_id, username)


@router.patch("/conversations/{conversation_id}/members/{username}", response_model=GroupConversationResponse)
async def set_group_member_role_route(conversation_id: uuid.UUID, username: str, payload: GroupMemberRoleRequest, current_user: User = Depends(get_current_user), session: Session = Depends(get_session)) -> GroupConversationResponse:
    return await set_group_member_role(session, current_user, conversation_id, username, payload.role)


@router.post("/conversations/with/{username}", response_model=ChatContextResponse)
async def conversation_with_user(username: str, current_user: User = Depends(get_current_user), session: Session = Depends(get_session)) -> ChatContextResponse:
    return await get_chat_context(session, current_user, username)


@router.get("/conversations/{conversation_id}", response_model=ChatContextResponse)
async def conversation_by_id(conversation_id: uuid.UUID, current_user: User = Depends(get_current_user), session: Session = Depends(get_session)) -> ChatContextResponse:
    return await get_chat_context_by_id(session, current_user, conversation_id)


@router.post("/conversations/with/{username}/messages", response_model=MessageResponse, status_code=status.HTTP_201_CREATED)
async def create_message_for_user(username: str, payload: SendMessageRequest, current_user: User = Depends(get_current_user), session: Session = Depends(get_session)) -> MessageResponse:
    storage = PostMediaStorageService(get_settings())
    try:
        media = [(item.storage_key, storage.public_url(item.storage_key)) for item in payload.media]
        for item in payload.media:
            storage.validate_key(item.storage_key, current_user.id, CHAT_MEDIA_PREFIX)
    except ValueError as exc:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="The chat-media object key is invalid.") from exc
    message, _ = await send_message_to_user(session, current_user, username, payload.content, payload.client_message_id, media)
    return message


@router.get("/conversations/{conversation_id}/messages", response_model=MessagePageResponse)
async def messages(
    conversation_id: uuid.UUID,
    after: str | None = Query(default=None),
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session),
) -> MessagePageResponse:
    return await list_messages(session, current_user, conversation_id, after)


@router.post("/conversations/{conversation_id}/messages", response_model=MessageResponse, status_code=status.HTTP_201_CREATED)
async def create_message(
    conversation_id: uuid.UUID,
    payload: SendMessageRequest,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session),
) -> MessageResponse:
    storage = PostMediaStorageService(get_settings())
    try:
        media = [(item.storage_key, storage.public_url(item.storage_key)) for item in payload.media]
        for item in payload.media:
            storage.validate_key(item.storage_key, current_user.id, CHAT_MEDIA_PREFIX)
    except ValueError as exc:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="The chat-media object key is invalid.") from exc
    return await send_message(session, current_user, conversation_id, payload.content, payload.client_message_id, media)


@router.post("/conversations/{conversation_id}/accept", response_model=ConversationResponse)
async def accept_chat_request(conversation_id: uuid.UUID, current_user: User = Depends(get_current_user), session: Session = Depends(get_session)) -> ConversationResponse:
    return await accept_request(session, current_user, conversation_id)


@router.post("/conversations/{conversation_id}/reject", response_model=ConversationResponse)
async def reject_chat_request(conversation_id: uuid.UUID, current_user: User = Depends(get_current_user), session: Session = Depends(get_session)) -> ConversationResponse:
    return await reject_request(session, current_user, conversation_id)


@router.post("/conversations/{conversation_id}/read", response_model=ChatReadResponse)
async def mark_chat_messages_read(conversation_id: uuid.UUID, message_id: uuid.UUID, current_user: User = Depends(get_current_user), session: Session = Depends(get_session)) -> ChatReadResponse:
    return await mark_messages_read(session, current_user, conversation_id, message_id)


@router.patch("/conversations/{conversation_id}/settings", response_model=ConversationResponse)
async def update_chat_settings(conversation_id: uuid.UUID, muted: bool | None = Query(default=None), archived: bool | None = Query(default=None), current_user: User = Depends(get_current_user), session: Session = Depends(get_session)) -> ConversationResponse:
    if muted is None and archived is None:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Provide muted or archived.")
    return await set_conversation_setting(session, current_user, conversation_id, muted=muted, archived=archived)
