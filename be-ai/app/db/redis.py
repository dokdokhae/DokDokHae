import redis.asyncio as redis
from app.core.config import settings


redisClient = redis.Redis(
    host=settings.REDIS_HOST,
    port=settings.REDIS_PORT,
    db=settings.REDIS_DB,
    decode_responses=True,
)

EVENT_STREAM_KEY = "user-events"


async def writeEventToStream(memberId: int, event: dict):
    data = {
        "memberId": str(memberId),
        "articleId": event["articleId"],
        "type": event["type"],
        "timestamp": event["timestamp"].isoformat(),
    }
    await redisClient.xadd(EVENT_STREAM_KEY, data)
