from pydantic import BaseModel, Field
from datetime import datetime, timezone

class Submission(BaseModel):
    sentence_id: int
    user_translation: str

class Analysis(BaseModel):
    sentence_id: int
    user_translation: str
    is_correct: bool
    feedback: str

class Evaluation(BaseModel):
    member_id: str
    article_id: str
    score: float
    analysis: list[Analysis]  # typing의 List 보다 내장 list를 권장
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
