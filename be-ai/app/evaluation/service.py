from app.core.logging import logger
from app.models.evaluation_model import LLMEvaluator
from motor.motor_asyncio import AsyncIOMotorDatabase


class EvaluationService:
    def __init__(self, db: AsyncIOMotorDatabase):
        self.logger = logger

        self.db = db
        self.grade_collection = None
        self.evaluator_model = LLMEvaluator()

    async def get_article_by_id(self, article_id):
        return await self.db.get_collection("articles").find_one({"_id": article_id})

    async def score_translation(self, article_id, submissions):
        
        article = await self.get_article_by_id(article_id)
        if not article:
            logger.error(f"{article_id}에 해당하는 기사가 없습니다.")
            return {"error": "Article not found"}
        
        original_sentences = {
            sentence.get("sentence_id"): sentence for sentence in article.get("sentences", [])
        }
        for submission in submissions:
            sentence_id = submission.get("sentence_id")

            original_sentence_data = original_sentences.get(sentence_id)
            if not original_sentence_data:
                logger.error(f"{sentence_id}에 해당하는 문장이 없습니다.")
                continue

            submissions["original_sentence"] = original_sentence_data.get("text", "")
            submissions["original_translation"] = original_sentence_data.get("translation", "")

        prompt = self._create_prompt(
            submissions
        )
        evaluate_response = await self.evaluator_model.llm_evaluate(prompt)
        print(evaluate_response.text)

    def _create_prompt(self, request):
        prompt = f"""
        역할(Role): 당신은 영한 번역 전문가이자 친절한 언어 튜터입니다. 사용자가 제출한 번역문을 평가하고, 개선을 위한 구체적인 피드백을 제공하는 것이 목표입니다.
        
        맥락(Context): 사용자는 한국인 영어 학습자입니다. 원문 기사 문장, 모범 답안(참조 번역), 그리고 사용자가 직접 번역한 문장을 제공받았습니다. 이 정보들을 활용하여 피드백을 작성해 주세요.
        
        요청(Task):
        아래 JSON 배열의 각 항목을 평가하고 그 결과를 JSON 배열 형태로 반환하세요.
        채점: 원문의 의미가 제대로 전달되었는지, 문법과 어휘 사용이 적절한지, 번역이 맥락에 맞게 자연스러운지 평가하고 정답 여부를 true/false로 판단하세요.
        구체적인 피드백: 정답 여부가 false인 번역에 한해, 오역, 어색한 표현, 문법 오류가 있는 부분을 찾아 한국어로 명확하게 지적해 주세요.
        개선된 번역 제안: 전체 문장에 대한 자연스럽고 정확한 번역을 제공해 주세요.
        오답 설명: 사용자의 번역이 왜 잘못되었는지, 그리고 제안한 번역이 왜 더 자연스러운지 핵심적인 이유를 한국어로 상세히 설명해 주세요.

        채점할 번역 목록:
        {request}
        """
        return prompt
