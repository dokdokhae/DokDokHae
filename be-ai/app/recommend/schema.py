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
    categories: Optional[List[str]] = None  # 사용자 선호 카테고리
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    class Config:
        arbitrary_types_allowed = True


class ArticleCandidate(BaseModel):
    """추천 후보 기사 정보"""
    id: ObjectId = Field(alias="_id")
    title: str
    published_at: datetime
    category: Optional[str] = None
    difficulty: Optional[float] = None
    embedding_vector: Optional[List[float]] = None
    popularity_score: Optional[float] = None
    view_7d: int = 0
    like_7d: int = 0
    grade_7d: int = 0
    thumbnail: Optional[str] = None
    url: Optional[str] = None
    author: Optional[str] = None
    urlToImage: Optional[str] = None
    sentences: Optional[List[dict]] = None

    class Config:
        arbitrary_types_allowed = True


