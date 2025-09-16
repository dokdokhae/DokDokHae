# ai-service/app/models/recommender_model.py
from sentence_transformers import SentenceTransformer

class SBERTEmbedder:
    def __init__(self):
        # 문장 임베딩에 최적화된 사전 학습 모델 로드
        self.model = SentenceTransformer('all-MiniLM-L6-v2')

    async def get_embedding(self, text: str) -> list:
        # 비동기 함수로 임베딩을 생성하는 것을 가정
        # 실제로는 CPU/GPU 연산이므로 blocking될 수 있음
        embedding = self.model.encode(text, convert_to_tensor=False)
        return embedding.tolist()