import requests
from datetime import datetime, timezone
import pprint
from bs4 import BeautifulSoup
from fastapi import Depends

from app.core.config import settings
from app.db.mongo import get_mongo
from app.news.utils import categorize
from app.core.logging import logger
from app.word.service import WordService
from app.news.schema import Article
from app.news.repository import ArticleRepository
from app.models.process_model import Preprocessor

import json
import httpx

class NewsService:
    def __init__(
            self, 
            repo: ArticleRepository,
            model: Preprocessor,
            api_key: str,
        ):
        self.api_key = api_key
        self.base_url = "https://content.guardianapis.com/search"
        self.repo = repo
        self.model = model

    async def fetch_api_news(self):
        logger.info("starting news collection job...")
        today_str = datetime.now().strftime("%Y-%m-%d")

        params = {
            "api-key": self.api_key,
            "from-date": "2020-01-01",
            "to-date": "2020-01-01",
            "show-fields": "body,headline,thumbnail",
            "page": 2,
            "page-size": 2,
            "order-by": "newest",
        }
        try:
            async with httpx.AsyncClient() as client:
                response = await client.get(self.base_url, params=params)
                response.raise_for_status()
                data = response.json()
                logger.info(data)

            articles_to_insert: list[dict] = []
            for result in data.get("response", {}).get("results", []):
                body = result.get("fields", {}).get("body")
                thumbnail = result.get("fields", {}).get("thumbnail", "")
                if not body:
                    continue

                byte_count = len(body.encode('utf-8'))
                if byte_count < 3000:
                    logger.info(f'Skip {result.get("webTitle", "")}')
                    continue
                
                formatted_content = await self.model.parse_html(body)

                section_id = result.get("sectionId", "")
                category = categorize(section_id)
                if category == "Other":
                    continue

                article: Article = Article(
                    news_id=result.get("id", ""),
                    title=result.get("webTitle", ""),
                    url=result.get("webUrl", ""),
                    raw_content=formatted_content,
                    published_at=result.get("webPublicationDate", ""),
                    status="raw",
                    difficulty=None,
                    sentences=[],
                    category=category,
                    url_to_image=thumbnail,
                    embedding_vector=[],
                    view_7d=0,
                    like_7d=0,
                    grade_7d=0,
                    popularity_7d=0,
                    popularity_updated_at=None,
                    processed_at=None,
                )

                articles_to_insert.append(article.model_dump())

            if articles_to_insert:
                await self.repo.insert_articles(articles_to_insert)
            else:
                logger.error("No articles found to insert.")

        except httpx.HTTPError as e:
            logger.error(f"Failed to fetch articles from Guardian API: {e}")
        except Exception as e:
            logger.error(f"An unexpected error occurred: {e}")

    #     word_service = WordService()
    #     articles = await word_service.get_raw_articles(None)

    #     for article in articles:
    #         await word_service.process_news_article(article)

    # async def process_raw_articles(self):
    #     articles = await self.repo.get_raw_articles()
    #     for article in articles:
    #         await self.word_service.process_news_article(article)
