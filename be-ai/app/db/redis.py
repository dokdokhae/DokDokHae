import redis.asyncio as redis
from app.core.config import settings
from redis.exceptions import ResponseError


redis_client = redis.Redis(
    host=settings.REDIS_HOST,
    port=settings.REDIS_PORT,
    db=settings.REDIS_DB,
    password=settings.REDIS_PASSWORD,
    decode_responses=True,
)

EVENT_STREAM_KEY = "user_event"
EVENT_GROUP = "user_event_group"
EVENT_CONSUMER = "fastapi_consumer"


async def write_event_to_stream(member_id: int, event: dict):
    data = {
        "member_id": str(member_id),
        "article_id": event.get("articleId") or "",
        "event_type": event.get("eventType") or "",
        "timestamp": event["timestamp"].isoformat() if event.get("timestamp") else datetime.now(timezone.utc).isoformat(),
    }
    await redis_client.xadd(EVENT_STREAM_KEY, data)


async def ensure_stream_group() -> None:
    try:
        await redis_client.xgroup_create(
            name=EVENT_STREAM_KEY, 
            groupname=EVENT_GROUP, 
            id="0-0", 
            mkstream=True
        )
    except ResponseError:
        pass
