import os
import tempfile
import shutil

from fastapi import APIRouter, File, UploadFile, HTTPException, status, Depends

from app.core.logging import logger
from app.speaking.schema import Transcription
from app.speaking.service import SpeackingService
from app.common.utils import success, fail
from app.db.mongo import get_mongo

router = APIRouter(prefix="/api/ai/v1")

@router.post("/articles/{article_id}/speaking")
async def evaluate_summary(article_id, audio_file: UploadFile = File(...), db=Depends(get_mongo)):
    service : SpeackingService = SpeackingService(db=db)
    try:
        with tempfile.NamedTemporaryFile(delete=False, suffix=".webm") as tmp:
            shutil.copyfileobj(audio_file.file, tmp)
            temp_path = tmp.name

    finally:
        audio_file.file.close()

    try:
        transcribed_text = service.transcribe_streaming_chirp2(temp_path)
        feedback = await service.get_ai_feedback(article_id=article_id, summary=transcribed_text)

        data = feedback
        return success(data.model_dump(), status_code=status.HTTP_200_OK)
    except Exception as e:
        logger.error(f"요약 채점 중 오류가 발생했습니다: {str(e)}")
        # raise HTTPException(status_code=500, detail="음성 처리 중 오류가 발생했습니다.")
        return fail("음성 처리 중 오류가 발생했습니다.", status_code=status.HTTP_500_INTERNAL_SERVER_ERROR)
    
    finally:
        os.remove(temp_path)