from motor.motor_asyncio import AsyncIOMotorDatabase
from fastapi import Depends
from app.news.schema import Article
from app.core.logging import logger

class ArticleRepository:
    def __init__(self, db: AsyncIOMotorDatabase):
        self.collection = db.get_collection("article")

    async def insert_articles(self, articles):
        await self.collection.insert_many(articles)
        logger.info(
                    f"Successfully inserted {len(articles)} articles."
                )

    async def get_raw_articles(self):
        cursor = await self.collection.find({"status": "raw"})
        raw_article = []
        async for article in cursor:
            raw_article.append(article)
        return raw_article
    
    async def update_article_data(self, article_id, update_field):
        update_doc = {"$set": update_field}
        await self.collection.update_one({"_id": article_id}, update_doc)
        logger.info("기사 전처리 완료")