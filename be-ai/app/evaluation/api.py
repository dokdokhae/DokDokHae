from fastapi import APIRouter, Depends, status
from app.evaluation.service import EvaluationService
from app.db.mongo import get_mongo
from schema import Submission
from app.common.utils import success, fail
from app.core.security import get_current_member_id

router = APIRouter(prefix="/api/ai/v1")

@router.post("/articles/{article_id}/evaluate")
async def evaluate_translation(
    article_id,
    request: list[Submission],
    db=Depends(get_mongo),
    member_id=Depends(get_current_member_id)
    ):
    service = EvaluationService(db)
    try:
        await service.score_translation(article_id, request, member_id)
        return success({"article_id": article_id}, status.HTTP_200_OK)
    except ValueError as e:
        return fail("해당 article이 존재하지 않습니다.", status.HTTP_404_NOT_FOUND)
    except Exception as e:
        return fail(str(e), status.HTTP_500_INTERNAL_SERVER_ERROR)