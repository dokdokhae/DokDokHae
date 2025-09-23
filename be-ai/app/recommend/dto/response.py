from datetime import datetime
from typing import List, Optional
from pydantic import BaseModel, Field


class FeedArticle(BaseModel):
    """피드 응답용 기사 정보"""
    article_id: str = Field(alias="articleId")
    title: str
    content: str = ""
    category: str
    published_at: datetime = Field(alias="publishedAt")
    author: Optional[str] = None
    url: Optional[str] = None
    url_to_image: Optional[str] = Field(default=None, alias="urlToImage")
    exp: int = 1
    article_like: bool = Field(default=False, alias="articleLike")
    article_read: bool = Field(default=False, alias="articleRead")


class FeedResponse(BaseModel):
    """추천 피드 응답"""
    articles: List[FeedArticle]
    pagination: "PaginationInfo"


class PaginationInfo(BaseModel):
    """페이지네이션 정보"""
    page: int
    size: int
    total_count: int
    total_pages: int
    has_next: bool
    has_prev: bool

# 순환 참조 방지용
FeedResponse.model_rebuild()


class DebugFeedArticle(FeedArticle):
    """디버그용 기사 정보"""
    breakdown: dict


class DebugFeedResponse(BaseModel):
    """디버그용 피드 응답"""
    articles: List[DebugFeedArticle]
    pagination: "PaginationInfo"

DebugFeedResponse.model_rebuild()
