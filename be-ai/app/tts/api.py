import io
from fastapi import APIRouter
from fastapi.responses import StreamingResponse
from gtts import gTTS
from app.tts.dto.request import TTSRequest

router = APIRouter(prefix="/api/ai/v1/tts", tags=["TTS"])


def generate_tts_audio(text: str, lang: str = "ko") -> io.BytesIO:
  mp3_fp = io.BytesIO()
  tts = gTTS(text=text, lang=lang)
  tts.write_to_fp(mp3_fp)
  mp3_fp.seek(0)
  return mp3_fp


@router.post("/word")
async def tts_word(body: TTSRequest):
  print("TTS Request Received:", body.text)
  audio_fp = generate_tts_audio(body.text, "en")
  return StreamingResponse(audio_fp, media_type="audio/mpeg")


@router.post("/sentence")
async def tts_sentence(body: TTSRequest):
  audio_fp = generate_tts_audio(body.text, "en")
  return StreamingResponse(audio_fp, media_type="audio/mpeg")
