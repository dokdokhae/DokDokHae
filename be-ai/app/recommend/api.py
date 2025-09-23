from fastapi import APIRouter, Depends, status, Query

from app.core.security import get_current_member_id
from app.db.redis import write_event_to_stream
from app.common.utils import success
from app.recommend.dto.request import EventCreateRequest, LevelTestSaveRequest
from app.recommend.dto.response import FeedResponse, DebugFeedResponse
from app.recommend.dependencies import get_recommend_service
from app.recommend.service import RecommendService


router = APIRouter(prefix="/api/ai/v1", tags=["Recommendation"])


@router.post("/events", status_code=status.HTTP_201_CREATED)
async def create_event(event: EventCreateRequest, member_id: int = Depends(get_current_member_id)):
    await write_event_to_stream(member_id, event.model_dump())
    return success({}, status_code=status.HTTP_201_CREATED)


@router.get("/feed", response_model=FeedResponse)
async def get_feed(
    page: int = Query(1, ge=1, description="페이지 번호 (1부터 시작)"),
    size: int = Query(20, ge=1, le=100, description="페이지 크기 (1-100)"),
    member_id: int = Depends(get_current_member_id),
    service: RecommendService = Depends(get_recommend_service)
):
    """
    추천 피드 API (페이지네이션 지원)
    
    사용자의 읽기 이력과 선호도를 기반으로 개인화된 기사 추천을 제공합니다.
    Cold Start와 Warm Start를 자동으로 분기하여 처리합니다.
    """
    feed_response = await service.get_feed(member_id=member_id, page=page, size=size)
    
    return success(feed_response.model_dump(by_alias=True))


@router.get("/debug/feed", response_model=DebugFeedResponse)
async def get_feed_debug(
    page: int = Query(1, ge=1, description="페이지 번호 (1부터 시작)"),
    size: int = Query(20, ge=1, le=100, description="페이지 크기 (1-100)"),
    member_id: int = Query(
        ..., ge=1, alias="memberId", description="디버그용 memberId (인증 우회)"
    ),
    service: RecommendService = Depends(get_recommend_service)
):
    """
    추천 피드 디버깅 API (페이지네이션 지원)
    
    각 기사의 점수 구성 요소(유사도, 난이도, 신선도, 인기도)를 포함하여 반환합니다.
    """
    feed_response = await service.get_feed_debug(member_id=member_id, page=page, size=size)
    
    return success(feed_response.model_dump(by_alias=True))


@router.post("/level-test", status_code=status.HTTP_201_CREATED)
async def save_level_test(
    body: LevelTestSaveRequest,
    member_id: int = Depends(get_current_member_id),
    service: RecommendService = Depends(get_recommend_service),
):
    await service.save_level_test_result(member_id, score=body.score, categories=body.categories)
    return success({}, status_code=status.HTTP_201_CREATED)


@router.post("/debug/popularity/recompute")
async def recompute_popularity_debug(
    days: int = Query(7, ge=1, le=30),
    service: RecommendService = Depends(get_recommend_service),
):
    """인기도 배치를 수동 실행 (디버그용). 인증 우회."""
    updated = await service.recompute_popularity(days=days)
    return success({})

