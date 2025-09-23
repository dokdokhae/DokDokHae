from fastapi import APIRouter, Depends, status
from app.evaluation.service import EvaluationService
from app.db.mongo import get_mongo
from schema import Submission
from app.common.utils import success, fail

router = APIRouter(prefix="/api/ai/v1")

@router.post("/articles/{article_id}/evaluate")
async def evaluate_translation(article_id, request: list[Submission]):
    service = EvaluationService(db=Depends(get_mongo))
    try:
        await service.score_translation(article_id, request)
        return success({"article_id": article_id}, status.HTTP_200_OK)
    except ValueError as e:
        return fail("해당 article이 존재하지 않습니다.", status.HTTP_404_NOT_FOUND)
    except Exception as e:
        return fail(str(e), status.HTTP_500_INTERNAL_SERVER_ERROR)