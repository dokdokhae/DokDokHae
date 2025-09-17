from fastapi import APIRouter, Depends, status
from pydantic import BaseModel, Field
from typing import Literal
from datetime import datetime

from app.core.security import getCurrentMemberId
from app.db.redis import writeEventToStream
from app.common.utils import success


class EventCreate(BaseModel):
    articleId: str
    type: Literal["OPEN", "READ_COMPLETE", "LIKE", "UNLIKE", "GRADE", "SEARCH"]
    timestamp: datetime = Field(..., description="이벤트 발생 시각 (UTC)")


router = APIRouter(prefix="/api/v1/ai", tags=["Event"])


@router.post("/events", status_code=status.HTTP_201_CREATED)
async def createEvent(event: EventCreate, memberId: int = Depends(getCurrentMemberId)):
    await writeEventToStream(memberId, event.model_dump())
    return success({}, statusCode=status.HTTP_201_CREATED)


