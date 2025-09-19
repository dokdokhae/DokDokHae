# ai-service/app/models/translator_model.py
from typing import Optional
import httpx
from app.core.config import settings
from app.core.logging import logger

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
            logger.error(f"An unexpected error occurred during translation: {e}")
            return None