import os
import tempfile
import shutil

from fastapi import APIRouter, File, UploadFile, HTTPException

from app.core.logging import logger
from app.speaking.schema import Transcription
from app.speaking.service import SpeackingService

router = APIRouter(prefix="/api/ai/v1")

@router.post("/articles/{article_id}/speaking")
async def evaluate_summary(article_id, audio_file: UploadFile = File(...)):
    service : SpeackingService = SpeackingService()
    try:
        with tempfile.NamedTemporaryFile(delete=False, suffix=".webm") as tmp:
            shutil.copyfileobj(audio_file.file, tmp)
            temp_path = tmp.name

    finally:
        audio_file.file.close()

    try:
        transcribed_text = service.transcribe_streaming_chirp2(temp_path)
        feedback = await service.get_ai_feedback(transcribed_text)

        return Transcription(
            transcription=transcribed_text,
            feedback=feedback
        )
    except Exception as e:
        logger.error(f"요약 채점 중 오류가 발생했습니다: {str(e)}")
        raise HTTPException(status_code=500, detail="음성 처리 중 오류가 발생했습니다.")
    
    finally:
        os.remove(temp_path)