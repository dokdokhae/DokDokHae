from fastapi import APIRouter
from app.evaluation.service import EvaluationService

router = APIRouter()
scoring_service = EvaluationService()

@router.post("/score_translation")
async def evaluate_translation(request):
    pass