from pydantic import BaseModel, Field
from datetime import datetime, timezone

def to_camel(string: str) -> str:
    parts = string.split('_')
    return parts[0] + ''.join(word.capitalize() for word in parts[1:])


class Submission(BaseModel):
    sentence_id: int = Field(alias="sentenceId")
    user_translation: str = Field(alias="userTranslation")

    class Config:
        allow_population_by_field_name = True
        alias_generator = to_camel
        populate_by_name = True

class EvaluateRequestDto(BaseModel):
    submissions = list[Submission]

class LLMRequest(BaseModel):
    sentence_id: int
    original_sentence: str
    original_translation: str
    user_translation: str

class Analysis(BaseModel):
    sentence_id: int
    user_translation: str
    is_correct: bool
    feedback: str

class Evaluation(BaseModel):
    member_id: int
    article_id: str
    score: float
    analysis: list[Analysis]  # typing의 List 보다 내장 list를 권장
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
