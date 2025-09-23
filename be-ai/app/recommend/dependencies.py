"""추천 모듈 의존성 주입 함수들"""

from app.db.mongo import get_mongo
from app.recommend.repository import RecommendRepository
from app.recommend.service import RecommendService


async def get_recommend_repository() -> RecommendRepository:
    """추천 리포지토리 의존성 주입"""
    db = await get_mongo()
    return RecommendRepository(db)


async def get_recommend_service() -> RecommendService:
    """추천 서비스 의존성 주입"""
    repository = await get_recommend_repository()
    return RecommendService(repository)
