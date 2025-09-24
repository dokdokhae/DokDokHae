from motor.motor_asyncio import AsyncIOMotorDatabase
from app.core.logging import logger

async def get_raw_articles(db: AsyncIOMotorDatabase):
    article_collection = db.get_collection('article')
    cursor = article_collection.find({"status": "raw"})
    raw_article = []
    async for article in cursor:
        raw_article.append(article)
    return raw_article

async def update_article_data(db: AsyncIOMotorDatabase, article_id, update_field):
    article_collection = db.get_collection('article')
    update_doc = {"$set": update_field}
    await article_collection.update_one({"_id": article_id}, update_doc)
    logger.info("기사 전처리 완료")