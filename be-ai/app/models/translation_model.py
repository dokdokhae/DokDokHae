# ai-service/app/models/translator_model.py
from typing import Optional
import httpx
from app.core.config import settings
from app.core.logging import logger
from google import genai
from app.news.schema import Translation

class PapagoTranslator:
    def __init__(self):
        self.logger = logger

        self.client_id = settings.NAVER_CLIENT_ID
        self.client_secret = settings.NAVER_CLIENT_SECRET
        self.url = 'https://papago.apigw.ntruss.com/nmt/v1/translation'
        self.headers = {
            "X-NCP-APIGW-API-KEY-ID": self.client_id,
            "X-NCP-APIGW-API-KEY": self.client_secret,
            'Content-Type': 'application/json'
        }

    async def translate(self, text: str) -> Optional[str]:
        
        if not text:
            return None

        data = {
            'source': "en",
            'target': "ko",
            'text': text
        }
        
        try:
            async with httpx.AsyncClient() as client:
                response = await client.post(self.url, headers=self.headers, json=data)
            rescode = response.status_code
            logger.info(f"Response Code: {rescode}")
            if rescode != 200:
                logger.error(f"Error during translation: {response.text}")
                return None
            translation = response.json()
            translated_text = translation['message']['result']['translatedText']
            return translated_text
            
        except httpx.HTTPStatusError as err:
            logger.error(f"HTTP Error during translation: {err}")
            return None
        except Exception as e:
            logger.error(f"An unexpected error occurred during translation: {str(e)}")
            return None
        
class GeminiTranslator:
    def __init__(self):
        self.client = genai.Client(api_key=settings.GEMINI_API_KEY)

    async def gemini_translate(self, sentences):
        gemini_input = [{"sentence_id": s["sentence_id"], "text": s["text"]} for s in sentences]
        prompt = f'''
        당신은 유능한 영한 번역가입니다. 주어진 뉴스기사의 한 문장을 한국어로 번역해서 JSON 형태로 반환하세요.
        번역할 문장: {gemini_input}
        '''
        try:
            logger.info("Sending request to Gemini API")
            response = self.client.models.generate_content(
                model="gemini-2.5-flash",
                contents=prompt,
                config={
                    "response_mime_type": "application/json",
                    "response_schema": list[Translation]
                }
            )
            return response.parsed
        
        except Exception as e:
            logger.error(f"Gemini API error: {e}")
            raise Exception(e)