import requests
from datetime import datetime
import pprint
from bs4 import BeautifulSoup

from app.core.config import settings
from app.db.mongo import get_mongo
from app.news.utils import categorize
from app.core.logging import logger
from app.word.service import WordService

import json
import httpx

## mongo db 연동 전
def save_txt(articles_to_insert, filename="articles.txt"):
        with open(filename, "w", encoding="utf-8") as f:
            f.write(f"작성 시간: {datetime.now().isoformat()}\n\n")
            json.dump(articles_to_insert, f, ensure_ascii=False, indent=2)
        f.write("\n")
THE_GUARDIAN_API_KEY = settings.GUARDIAN_KEY

class NewsService:
    def __init__(self):
        self.api_key = THE_GUARDIAN_API_KEY
        self.base_url = "https://content.guardianapis.com/search"
        self.article_collection = None


    async def fetch_api_news(self):
        logger.info("starting news collection job...")
        today_str = datetime.now().strftime("%Y-%m-%d")

        params = {
            "api-key": self.api_key,
            "from-date": "2020-01-01",
            "to-date": today_str,
            "show-fields": "body, headline, thumbnail",
            "page-size": 50,
            "order-by": "newest",
        }
        try:
            async with httpx.AsyncClient() as client:
                response = requests.get(self.base_url, params=params)
                response.raise_for_status()
                data = response.json()

            articles_to_insert = []
            for result in data.get("response", {}).get("results", []):
                body = result.get("fields", {}).get("body")
                if not body:
                    continue

                byte_count = len(body.encode('utf-8'))
                if byte_count < 6000:
                    logger.info(f'Skip {result.get("webTitle", "")}')
                    continue
                
                soup = BeautifulSoup(result["fields"]["body"], "html.parser")
                paragraphs = [p.get_text().strip() for p in soup.find_all("p")]
                formatted_content = "\n\n".join(paragraphs)

                section_id = result.get("sectionId", "")
                category = categorize(section_id)
                if category == "Other":
                    continue

                article = {
                    "news_id": result.get("id", ""),
                    "title": result.get("webTitle", ""),
                    "url": result.get("webUrl", ""),
                    "raw_content": formatted_content,
                    "published_at": result.get("webPublicationDate", ""),
                    "status": "raw",
                    "difficulty": None,
                    "sentences": [],
                    "category": category,
                    "url_to_image": result.get("fields", {}).get("thumbnail", ""),
                    "embedding_vector": [],
                    "view_7d": 0,
                    "like_7d": 0,
                    "grade_7d": 0,
                    "popularity_7d": 0,
                    "popularity_updated_at": None,
                    "processed_at": None,
                    "created_at": datetime.now().isoformat(),
                    "updated_at": datetime.now().isoformat(),
                }
                articles_to_insert.append(article)

            if articles_to_insert:

                # save_txt(articles_to_insert, "articles.txt")
                collection = (await get_mongo())["article"]
                insert_result = await collection.insert_many(articles_to_insert)
                logger.info(
                    f"Successfully inserted {len(insert_result.inserted_ids)} articles."
                )
            else:
                logger.info("No articles found to insert.")

        except requests.exceptions.RequestException as e:
            logger.error(f"Failed to fetch articles from Guardian API: {e}")
        except Exception as e:
            logger.error(f"An unexpected error occurred: {e}")

        word_service = WordService()
        articles = await word_service.get_raw_articles(None)

        for article in articles:
            await word_service.process_news_article(article)

# NewsService().fetch_api_news()