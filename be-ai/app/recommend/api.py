from fastapi import APIRouter, Depends, status

from app.core.security import get_current_member_id
from app.db.redis import write_event_to_stream
from app.common.utils import success
from app.recommend.dto.request import EventCreateRequest


router = APIRouter(prefix="/api/v1/ai", tags=["Event"])


@router.post("/events", status_code=status.HTTP_201_CREATED)
async def create_event(event: EventCreateRequest, member_id: int = Depends(get_current_member_id)):
    await write_event_to_stream(member_id, event.model_dump())
    return success({}, status_code=status.HTTP_201_CREATED)


