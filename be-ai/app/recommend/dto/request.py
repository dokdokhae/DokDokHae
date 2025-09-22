from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime

from app.recommend.schema import EventType


class EventCreateRequest(BaseModel):
    articleId: Optional[str] = None
    eventType: EventType
    timestamp: datetime


class FeedRequest(BaseModel):
    """추천 피드 요청"""
    page: int = Field(1, min=1, description="페이지 번호 (1부터 시작)")
    size: int = Field(20, min=1, max=100, description="페이지 크기 (1-100)")
