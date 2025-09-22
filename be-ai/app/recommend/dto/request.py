from pydantic import BaseModel
from typing import Optional
from datetime import datetime

from app.recommend.schema import EventType


class EventCreateRequest(BaseModel):
    articleId: Optional[str] = None
    eventType: EventType
    timestamp: datetime
