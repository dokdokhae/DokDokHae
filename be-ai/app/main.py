from contextlib import asynccontextmanager
import asyncio

from fastapi import FastAPI, Request, HTTPException
from fastapi.exceptions import RequestValidationError
from apscheduler.schedulers.asyncio import AsyncIOScheduler
from apscheduler.triggers.cron import CronTrigger

from app.core.config import settings
from app.db.mongo import connect_mongo, close_mongo
from app.db.redis import ensure_stream_group
from app.news.service import NewsService
from app.recommend.api import router as events_router
from app.recommend.worker import run_consumer_forever
from app.word.service import WordService
from app.common.utils import fail, success

async def collect_news():
    news_service = NewsService()
    await news_service.fetch_api_news()
    
async def news_collection_and_preprocess():
    NewsService().fetch_api_news()
    ### mongo db 연결 전
    service = WordService(output_dir="output")
    articles = service.get_raw_articles("c:/PJT/S13P21A104/be-ai/articles.txt")
    for article in articles:
        await service.process_news_article(article)

@asynccontextmanager
async def lifespan(app: FastAPI):
    await connect_mongo()

    scheduler = AsyncIOScheduler()
    scheduler.add_job(
        collect_news,
        trigger=CronTrigger(hour=11, minute=42),
        id="news_collection_job",
        name="Daily News Collection Job",
        replace_existing=True,
    )
    scheduler.start()

    await ensure_stream_group()
    consumer_task = asyncio.create_task(run_consumer_forever())
    app.state.redis_consumer_task = consumer_task
    yield

    scheduler.shutdown(wait=False)

    consumer_task = getattr(app.state, "redis_consumer_task", None)
    if consumer_task:
        consumer_task.cancel()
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
        return success({"health": "ok"})

    app.include_router(events_router)

    @app.exception_handler(RequestValidationError)
    async def validation_exception_handler(request: Request, exc: RequestValidationError):
        errors = [{"field": e["loc"][-1] if e.get("loc") else None, "message": e.get("msg")} for e in exc.errors()]
        return fail("Validation Error", status_code=422, errors=errors)

    @app.exception_handler(HTTPException)
    async def http_exception_handler(request: Request, exc: HTTPException):
        return fail(str(exc.detail), status_code=exc.status_code)

    @app.exception_handler(Exception)
    async def unhandled_exception_handler(request: Request, exc: Exception):
        return fail("Internal Server Error", status_code=500)

    return app

app = create_app()