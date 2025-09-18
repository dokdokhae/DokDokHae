from contextlib import asynccontextmanager

from fastapi import FastAPI
from apscheduler.schedulers.asyncio import AsyncIOScheduler
from apscheduler.triggers.cron import CronTrigger

from app.core.config import settings
from app.db.mongo import connect_mongo, close_mongo
from app.news.service import NewsService
from app.recommend.api import router as eventsRouter
from fastapi import Request
from app.common.utils import fail, success
from fastapi.exceptions import RequestValidationError
from fastapi import HTTPException

async def collect_news():
    news_service = NewsService()
    await news_service.fetch_api_news()

@asynccontextmanager
async def lifeSpan(app: FastAPI):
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
    yield

    scheduler.shutdown()
    await close_mongo()

def createApp() -> FastAPI:
    app = FastAPI(
        title=settings.APP_NAME,
        version="1.0.0",
        docs_url="/docs",
        openapi_url="/openapi.json",
        lifespan=lifeSpan,
    )

    @app.get("/health")
    async def health():
        return success({"health": "ok"})

    app.include_router(eventsRouter)

    @app.exception_handler(Exception)
    async def unhandledExceptionHandler(request: Request, exc: Exception):
        return fail("Internal Server Error", statusCode=500)

    @app.exception_handler(RequestValidationError)
    async def validationExceptionHandler(request: Request, exc: RequestValidationError):
        errors = [{"field": e["loc"][-1] if e.get("loc") else None, "message": e.get("msg")} for e in exc.errors()]
        return fail("Validation Error", statusCode=422, errors=errors)

    @app.exception_handler(HTTPException)
    async def httpExceptionHandler(request: Request, exc: HTTPException):
        return fail(str(exc.detail), statusCode=exc.status_code)

    return app

app = createApp()