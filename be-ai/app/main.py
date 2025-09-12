from contextlib import asynccontextmanager

from fastapi import FastAPI
from apscheduler.schedulers.asyncio import AsyncIOScheduler
from apscheduler.triggers.cron import CronTrigger

from app.core.config import settings
from app.db.mongo import connect_mongo, close_mongo
from app.news.service import NewsService

@asynccontextmanager
async def lifespan(app: FastAPI):
    await connect_mongo()

    scheduler = AsyncIOScheduler()
    scheduler.add_job(
        NewsService().fetch_api_news,
        trigger=CronTrigger(hour=15, minute=55),
        id="news_collection_job",
        name="Daily News Collection Job",
        replace_existing=True,
    )
    scheduler.start()
    yield

    scheduler.shutdown()
    await close_mongo()

def create_app() -> FastAPI:
    app = FastAPI(
        title=settings.APP_NAME,
        version="1.0.0",
        docs_url="/docs",
        openapi_url="/openapi.json",
        lifespan=lifespan,
    )

    @app.get("/health")
    async def health():
        return {"status": "ok"}

    return app

app = create_app()