from pydantic import BaseModel
from typing import Optional
from datetime import datetime

from app.recommend.schema import EventType


class EventCreateRequest(BaseModel):
    article_id: Optional[str] = None
    event_type: EventType
    timestamp: datetime
