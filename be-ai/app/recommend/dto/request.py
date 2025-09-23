from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime

from app.recommend.schema import EventType


class EventCreateRequest(BaseModel):
    articleId: Optional[str] = None
    eventType: EventType
    timestamp: datetime


class LevelTestSaveRequest(BaseModel):
    score: int = Field(..., ge=0, le=100)
    categories: Optional[List[str]] = None
