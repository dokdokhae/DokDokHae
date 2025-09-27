from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime, timezone

class Token(BaseModel):
    text:str
    lemma: str
    ner_tag: str
    dep_tag: str
    head_token_text: str

class Sentence(BaseModel):
    sentence_id: int
    text: str
    tokens: list[Token]
    translation: Optional[str]
    is_paragraph_end: bool

class Article(BaseModel):
    news_id: str
    title: str
    url: str
    raw_content: str
    published_at: str
    status: str
    difficulty: Optional[int]
    sentences: list[Sentence]
    category: str
    url_to_image: str
    embedding_vector: list[int]
    view_7d: int
    like_7d: int
    grade_7d: int
    popularity_7d: int
    popularity_updated_at: Optional[str]
    processed_at: Optional[str]
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class Translation(BaseModel):
    sentence_id: int
    translation: Optional[str]