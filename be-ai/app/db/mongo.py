from motor.motor_asyncio import AsyncIOMotorClient
from app.core.config import settings

_client: AsyncIOMotorClient | None = None

async def connect_mongo():
    global _client
    _client = AsyncIOMotorClient(settings.MONGO_URI)

async def get_mongo():
    return _client[settings.MONGO_DB]

async def close_mongo():
    _client.close()
