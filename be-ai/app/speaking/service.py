import os
from motor.motor_asyncio import AsyncIOMotorDatabase
from google.cloud.speech_v2 import SpeechClient
from google.cloud.speech_v2.types import cloud_speech
from google.api_core.client_options import ClientOptions
import getpass
from google import genai
from app.core.config import settings
from app.core.logging import logger
from app.core.config import settings
from app.speaking.repository import get_article_by_id
from app.speaking.schema import Transcription

class SpeackingService:

    def __init__(self, db: AsyncIOMotorDatabase):
        self.db = db
        try:
            # Instantiates a client
            self.client = SpeechClient(
                client_options=ClientOptions(
                    api_endpoint="us-central1-speech.googleapis.com",
                )
            )
        except Exception as e:
            raise RuntimeError(str(e))
    
    def transcribe_streaming_chirp2(
        self,
        audio_file: str
    ) -> cloud_speech.StreamingRecognizeResponse:

        with open(audio_file, "rb") as f:
            content = f.read()
        
        CHUNK_SIZE = 8000  # 8KB, API 제한(25600)보다 작은 안전한 크기

        stream = [
            content[i:i + CHUNK_SIZE]
            for i in range(0, len(content), CHUNK_SIZE)
        ]
        audio_requests = (
            cloud_speech.StreamingRecognizeRequest(audio=audio) for audio in stream
        )

        recognition_config = cloud_speech.RecognitionConfig(
            auto_decoding_config=cloud_speech.AutoDetectDecodingConfig(),
            language_codes=["en-US"],
            model="chirp_2",
        )
        streaming_config = cloud_speech.StreamingRecognitionConfig(
            config=recognition_config
        )
        config_request = cloud_speech.StreamingRecognizeRequest(
            recognizer=f"projects/{settings.GCP_PROJECT_ID}/locations/us-central1/recognizers/_",
            streaming_config=streaming_config,
        )

        def requests(config: cloud_speech.RecognitionConfig, audio: list):
            yield config
            yield from audio

        # Transcribes the audio into text
        responses_iterator = self.client.streaming_recognize(
            requests=requests(config_request, audio_requests)
        )

        transcript = [
            result.alternatives[0].transcript
            for response in responses_iterator
            for result in response.results
            if result.alternatives
        ]

        logger.info(f"Transcript: {' '.join(transcript)}")
        return " ".join(transcript)

    async def get_ai_feedback(self, article_id, summary: str):
    # GMS KEY를 입력하는 단계입니다. 실제 서비스에서는 환경변수나 KMS를 활용하세요!
        # if not os.environ.get("GEMINI_API_KEY"):
        #     os.environ["GEMINI_API_KEY"] = getpass.getpass("GMS KEY를 입력하세요: ")

        # Gemini 클라이언트 생성 (base_url을 GMS로 설정)
        client = genai.Client(
            api_key=settings.GMS_KEY,
            http_options={"base_url": "https://gms.ssafy.io/gmsapi/generativelanguage.googleapis.com"}

        )

        article = await get_article_by_id(db=self.db, article_id=article_id)
        news = ''
        for s in article['sentences']:
            news += " " + s["text"]
            logger.info(f"기사: {news}")

        prompt = f"""
            당신은 영어 학습 튜터입니다. 주어진 기사의 전문을 보고 사용자의 요약이 적절한지 평가하고 학습을 위한 피드백을 제공하세요.

            기사 전문: {news.strip()}

            사용자의 요약: {summary}
        """

        # Gemini 스트리밍 응답 예시 (동기 제너레이터)
        stream = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=prompt,
            config={
                "response_mime_type": "application/json",
                "response_schema": Transcription
            }
        )
        return stream.parsed
        # print("Gemini 스트리밍 응답:")
        # for chunk in stream:
        #     if hasattr(chunk, "text") and chunk.text:
        #         print(chunk.text, end="", flush=True)


