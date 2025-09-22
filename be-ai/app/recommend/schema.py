from datetime import datetime, timezone
from enum import Enum
from typing import Optional, Union, List
from pydantic import BaseModel, Field
from bson import ObjectId


class EventType(str, Enum):
    OPEN = "OPEN"
    READ_COMPLETE = "READ_COMPLETE"
    LIKE = "LIKE"
    UNLIKE = "UNLIKE"
    GRADE = "GRADE"
    SEARCH = "SEARCH"


class Event(BaseModel):
    _id: Optional[ObjectId] = None
    member_id: int
    article_id: Optional[ObjectId] = None
    event_type: EventType
    timestamp: datetime
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    class Config:
        arbitrary_types_allowed = True


class EvaluateRecord(BaseModel):
    _id: Optional[ObjectId] = None
    member_id: int
    article_id: ObjectId
    score: float
    analysis: Optional[List[dict]] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    class Config:
        arbitrary_types_allowed = True


class MemberProfile(BaseModel):
    _id: Optional[ObjectId] = None
    member_id: int
    user_vec: Optional[List[float]] = None
    read_count: float = 0.0
    level_score: float = 0.0
    level_count: int = 0
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    class Config:
        arbitrary_types_allowed = True
