from contextlib import asynccontextmanager
import asyncio

from fastapi import FastAPI, Request, HTTPException
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from apscheduler.schedulers.asyncio import AsyncIOScheduler
from apscheduler.triggers.cron import CronTrigger

from app.core.config import settings
from app.db.mongo import connect_mongo, close_mongo, get_mongo
from app.db.redis import ensure_stream_group
from app.news.service import NewsService
from app.recommend.api import router as events_router
from app.evaluation.api import router as evaluate_router
from app.recommend.worker import run_consumer_forever
from app.word.service import WordService
from app.common.utils import fail, success
from app.recommend.repository import RecommendRepository
from app.recommend.service import RecommendService
from app.news.repository import ArticleRepository
from app.word.repository import VocabRepository
from app.models.process_model import Preprocessor
from app.models.embedding_model import SBERTEmbedder
from app.models.translation_model import PapagoTranslator
from app.models.difficulty_rating_model import DifficultyMeter
from app.core.logging import logger
from app.tts.api import router as tts_router

async def collect_news():
    db = await get_mongo()
    repo = ArticleRepository(db)
    translator = PapagoTranslator()
    news_service = NewsService(repo=repo, model=Preprocessor(translator=translator), api_key=settings.GUARDIAN_KEY)
    await news_service.fetch_api_news()

    vocab_repo = VocabRepository(db)
    difficulty_model = DifficultyMeter(repo=vocab_repo)
    await difficulty_model.load_cerf_vocab()


    word_service = WordService(
        repo=repo,
        embedding_model=SBERTEmbedder(),
        preprocessor=Preprocessor(translator=translator),
        difficulty_meter=difficulty_model
    )
    await word_service.process_raw_articles()
    
# async def news_collection_and_preprocess():
#     NewsService().fetch_api_news()
#     ### mongo db 연결 전
#     service = WordService(output_dir="output")
#     articles = service.get_raw_articles("c:/PJT/S13P21A104/be-ai/articles.txt")
#     for article in articles:
#         await service.process_news_article(article)

async def run_popularity_batch():
    mongo = await get_mongo()
    repo = RecommendRepository(mongo)
    service = RecommendService(repo)
    try:
        logger.info("[스케줄러] 인기도 배치 실행 시작")
        updated = await service.recompute_popularity(days=7)
        logger.info(f"[스케줄러] 인기도 배치 실행 완료 - 업데이트: {updated}")
    except Exception as e:
        logger.exception(f"[스케줄러] 인기도 배치 실행 실패: {e}")

@asynccontextmanager
async def lifespan(app: FastAPI):
    await connect_mongo()

    scheduler = AsyncIOScheduler()
    scheduler.add_job(
        collect_news,
        trigger=CronTrigger(hour=13, minute=37),
        id="news_collection_job",
        name="Daily News Collection Job",
        replace_existing=True,
    )
    scheduler.add_job(
        run_popularity_batch,
        trigger=CronTrigger(hour=4, minute=0),
        id="popularity_batch_job",
        name="Daily Popularity Batch Job",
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
        docs_url="/api/ai/v1/docs",
        openapi_url="/api/ai/v1/openapi.json",
        lifespan=lifespan,
    )

    app.add_middleware(
        CORSMiddleware,
        allow_origins=[
            "http://localhost:5173",
            "https://localhost:5173",
            "https://j13a104.p.ssafy.io",
        ],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    @app.get("/api/ai/v1/health")
    async def health():
        return success({"health": "ok"})

    app.include_router(events_router)
    app.include_router(evaluate_router)
    app.include_router(tts_router)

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