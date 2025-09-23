from google import genai
from app.core.config import settings
from app.core.logging import logger
from app.evaluation.schema import Analysis

class LLMEvaluator:
    def __init__(self):
        self.client = genai.Client(api_key=settings.GEMINI_API_KEY)

    async def llm_evaluate(self, prompt):
        try:
            logger.info("Sending request to Gemini API")
            response = self.client.models.generate_content(
                model="gemini-2.5-flash",
                contents=prompt,
                config={
                    "response_mime_type": "application/json",
                    "response_schema": list[Analysis]
                }
            )
            return response.parsed
        
        except Exception as e:
            logger.error(f"Gemini API error: {e}")
            raise Exception(e)

    