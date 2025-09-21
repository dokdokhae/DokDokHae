from pydantic import BaseModel
from typing import Optional
from datetime import datetime

from app.recommend.schema import EventType


class EventCreateRequest(BaseModel):
    article_id: Optional[str] = None  # API에서는 String으로 받고, worker에서 ObjectId로 변환
    event_type: EventType
    timestamp: datetime
