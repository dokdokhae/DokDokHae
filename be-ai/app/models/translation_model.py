# ai-service/app/models/translator_model.py
import requests
import asyncio
from typing import Optional

from app.core.config import settings

class PapagoTranslator:
    def __init__(self):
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
        
        # requests 라이브러리는 동기적이지만, asyncio.to_thread를 사용하여 비동기처럼 호출
        loop = asyncio.get_event_loop()
        try:
            response = await loop.run_in_executor(None, lambda: requests.post(self.url, headers=self.headers, json=data))
            rescode = response.status_code
            print(f"Response Code: {rescode}")
            if rescode != 200:
                print(f"Error during translation: {response.text}")
                return None
            translation = response.json()
            translated_text = translation['message']['result']['translatedText']
            return translated_text
            
        except requests.exceptions.HTTPError as err:
            print(f"HTTP Error during translation: {err}")
            return None
        except Exception as e:
            print(f"An unexpected error occurred during translation: {e}")
            return None