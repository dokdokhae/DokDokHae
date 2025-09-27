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
        cursor = self.collection.find({"status": "raw"})
        raw_article = []
        async for article in cursor:
            raw_article.append(article)
        return raw_article
    
    async def update_article_data(self, article_id, update_field):
        update_doc = {"$set": update_field}
        await self.collection.update_one({"_id": article_id}, update_doc)
        logger.info("기사 전처리 완료")

    async def get_all_articles(self):
        """
        데이터베이스에서 모든 기사를 가져옵니다.
        """
        cursor = self.collection.find({})
        # async for 문을 사용해 커서를 순회하며 모든 문서를 리스트에 담습니다.
        articles = [article async for article in cursor]
        return articles