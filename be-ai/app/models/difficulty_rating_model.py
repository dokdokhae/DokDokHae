import numpy as np
from app.word.repository import VocabRepository

class DifficultyMeter:
    CEFR_WEIGHTS = {"A1": 0.1, "A2": 0.2, "B1": 0.4, "B2": 0.6, "C1": 0.8, "C2": 1.0}

    def __init__(self, repo: VocabRepository):
        self.repo = repo
        self.cerf_vocab = None
        self.common_words = {
            "the", "a", "an", "is", "are", "be", "was", "were",
            "of", "in", "to", "for", "with", "on", "at", "as",
            "by", "that", "which"
        }

    async def load_cerf_vocab(self):
        self.cerf_vocab = await self.repo.get_cefr_vocab()

    def _calculate_lexical_difficulty(self, sentences):
        total_words = 0
        common_word_count = 0
        vocab = []

        cefr_score_sum = 0.0
        cefr_word_count = 0

        for sentence in sentences:
            tokens = sentence.get("tokens", [])
            total_words += len(tokens)
            for token in tokens:
                lemma = token["lemma"]
                vocab.append(lemma)
                if lemma in self.common_words:
                    common_word_count += 1
                if lemma in self.cerf_vocab:
                    level = self.cerf_vocab[lemma]
                    weight = self.CEFR_WEIGHTS.get(level, 0.5)  # 기본값 중간
                    cefr_score_sum += weight
                    cefr_word_count += 1

        if total_words == 0:
            return 0.0

        # Common word 비율
        common_word_ratio = common_word_count / total_words

        # Type-Token Ratio (어휘 다양성 ↑ → 난이도 ↑)
        unique_words = len(set(vocab))
        ttr = unique_words / total_words if total_words > 0 else 0

        # CEFR 기반 어휘 복잡도
        cefr_score = cefr_score_sum / total_words if total_words > 0 else 0

        # 최종 점수 (가중합)
        score = (1 - common_word_ratio) * 0.3 + (ttr * 0.3) + (cefr_score * 0.4)
        return min(max(score, 0.0), 1.0)

    def _calculate_syntactic_difficulty(self, sentences):
        total_sentences = len(sentences)
        total_words = 0
        total_clauses = 0

        for sentence in sentences:
            tokens = sentence.get("tokens", [])
            total_words += len(tokens)
            for token in tokens:
                if token["dep_tag"] in ["cc", "advcl", "relcl", "csubj", "xcomp"]:
                    total_clauses += 1

        if total_sentences == 0:
            return 0.0

        avg_sentence_length = total_words / total_sentences

        # log 스케일 적용
        length_score = min(np.log1p(avg_sentence_length) / np.log1p(40), 1.0)
        clause_score = min(np.log1p(total_clauses) / np.log1p(total_sentences * 2), 1.0)

        return (length_score * 0.6) + (clause_score * 0.4)

    def _calculate_ner_difficulty(self, sentences):
        total_words = 0
        named_entity_count = 0

        for sentence in sentences:
            tokens = sentence.get("tokens", [])
            total_words += len(tokens)
            for token in tokens:
                if token["ner_tag"] != "O":
                    named_entity_count += 1

        if total_words == 0:
            return 0.0

        return named_entity_count / total_words

    def calculate_difficulty(self, sentences: dict):
        lexical_difficulty = self._calculate_lexical_difficulty(sentences)
        syntactic_difficulty = self._calculate_syntactic_difficulty(sentences)
        ner_difficulty = self._calculate_ner_difficulty(sentences)

        final_score = (
            lexical_difficulty * 0.5
            + syntactic_difficulty * 0.3
            + ner_difficulty * 0.2
        )

        return round(final_score * 100, 2)
    


# Article 스키마에 category 필드가 있다고 가정합니다.
# sentences는 기존과 동일한 형태의 리스트라고 가정합니다.

class DifficultyMeterV2:
    CEFR_WEIGHTS = {"A1": 0.1, "A2": 0.2, "B1": 0.4, "B2": 0.6, "C1": 0.8, "C2": 1.0}
    CATEGORY_WEIGHTS = {
        "science": 1.0, "technology": 0.9, "politics": 0.8, "business": 0.8,
        "world": 0.7, "sports": 0.5, "entertainment": 0.4, "health": 0.6,
        "general": 0.6 
    }

    def __init__(self, repo: VocabRepository):
        self.repo = repo
        self.cerf_vocab = None
        # 분야별 전문 용어 사전 (DB나 파일에서 로드하는 것을 추천)
        self.jargon_vocab = {
            "business": {"leverage", "asset", "liability", "equity", "bull market"},
            "technology": {"algorithm", "API", "backend", "cloud", "latency"}
        }
        # 불용어 목록은 더 확장하는 것이 좋습니다.
        self.stopwords = {
            "the", "a", "an", "is", "are", "be", "was", "were", "of", "in", "to", 
            "for", "with", "on", "at", "as", "by", "that", "which", "it", "he", "she"
        }

    async def load_cerf_vocab(self):
        self.cerf_vocab = await self.repo.get_cefr_vocab()

    def _calculate_lexical_difficulty(self, sentences):
        total_words = 0
        stopword_count = 0
        vocab = []
        cefr_score_sum = 0.0
        cefr_word_count = 0

        for sentence in sentences:
            tokens = sentence.get("tokens", [])
            for token in tokens:
                total_words += 1
                lemma = token["lemma"].lower()
                vocab.append(lemma)
                if lemma in self.stopwords:
                    stopword_count += 1
                if self.cerf_vocab and lemma in self.cerf_vocab:
                    level = self.cerf_vocab[lemma]
                    weight = self.CEFR_WEIGHTS.get(level, 0.5)
                    cefr_score_sum += weight
                    cefr_word_count += 1
        
        if total_words == 0:
            return 0.0

        # 1. Type-Token Ratio (어휘 다양성)
        ttr = len(set(vocab)) / total_words if total_words > 0 else 0

        # 2. CEFR 기반 어휘 수준 (CEFR 단어만의 평균 점수)
        avg_cefr_score = cefr_score_sum / cefr_word_count if cefr_word_count > 0 else 0
        
        # 3. 고급 어휘 사용 비율 (CEFR 단어가 전체에서 차지하는 비율)
        cefr_ratio = cefr_word_count / total_words
        
        # CEFR 점수와 비율을 조합하여 최종 어휘 점수 계산
        cefr_final_score = avg_cefr_score * cefr_ratio

        # 최종 어휘 난이도: TTR(다양성)과 CEFR(수준)을 조합
        score = (ttr * 0.4) + (cefr_final_score * 0.6)
        return min(max(score, 0.0), 1.0)

    def _calculate_syntactic_difficulty(self, sentences):
        num_sentences = len(sentences)
        if num_sentences == 0:
            return 0.0

        total_words = 0
        total_clauses = 0
        sentence_lengths = []
        
        # 더 많은 절 관련 태그 추가
        clause_tags = {"cc", "advcl", "relcl", "csubj", "xcomp", "ccomp", "acl"}

        for sentence in sentences:
            tokens = sentence.get("tokens", [])
            num_words = len(tokens)
            sentence_lengths.append(num_words)
            total_words += num_words
            for token in tokens:
                if token["dep_tag"] in clause_tags:
                    total_clauses += 1

        # 1. 평균 문장 길이 점수 (기존과 유사)
        avg_len = total_words / num_sentences
        len_score = min(np.log1p(avg_len) / np.log1p(35), 1.0) # 최대 기준 길이를 35로 조정

        # 2. 문장 길이 표준 편차 점수 (새로운 지표)
        len_std_dev = np.std(sentence_lengths)
        # 표준편차가 10 이상이면 매우 가변적이라고 가정
        len_std_score = min(len_std_dev / 10, 1.0)

        # 3. 절 복잡도 점수
        clause_per_sentence = total_clauses / num_sentences
        clause_score = min(np.log1p(clause_per_sentence) / np.log1p(3), 1.0) # 문장 당 절 3개 이상이면 복잡

        # 가중 합산
        score = (len_score * 0.5) + (len_std_score * 0.2) + (clause_score * 0.3)
        return min(max(score, 0.0), 1.0)

    def _calculate_contextual_difficulty(self, sentences, category):
        total_words = 0
        ner_count = 0
        jargon_count = 0
        
        category_jargon_set = self.jargon_vocab.get(category, set())

        for sentence in sentences:
            tokens = sentence.get("tokens", [])
            for token in tokens:
                total_words += 1
                if token["ner_tag"] != "O":
                    ner_count += 1
                if token["lemma"] in category_jargon_set:
                    jargon_count += 1
        
        if total_words == 0:
            return 0.0

        # 1. NER 비율
        ner_ratio = ner_count / total_words
        
        # 2. 전문 용어 비율
        jargon_ratio = jargon_count / total_words

        # 전문 용어에 더 높은 가중치 부여
        score = (ner_ratio * 0.3) + (jargon_ratio * 0.7)
        return min(max(score, 0.0), 1.0)
        
    def calculate_difficulty(self, article: dict):
        sentences = article.get("sentences", [])
        category = article.get("category", "general") # 카테고리 없으면 'general'
        num_sentences = len(sentences)

        if num_sentences == 0:
            return 0.0

        lexical_diff = self._calculate_lexical_difficulty(sentences)
        syntactic_diff = self._calculate_syntactic_difficulty(sentences)
        contextual_diff = self._calculate_contextual_difficulty(sentences, category)

        # 기사 길이(문장 수)에 대한 점수 추가
        # 150문장 이상이면 매우 길다고 가정
        length_score = min(np.log1p(num_sentences) / np.log1p(30), 1.0)

        # 카테고리 기본 가중치
        category_weight = self.CATEGORY_WEIGHTS.get(category, 0.6)

        # 최종 점수: 각 요소를 종합하고 카테고리 가중치를 곱해줌
        # 가중치 재조정: 어휘(0.4), 구문(0.3), 문맥(0.2), 길이(0.1)
        base_score = (
            lexical_diff * 0.4
            + syntactic_diff * 0.3
            + contextual_diff * 0.2
            + length_score * 0.1
        )
        
        # 최종 점수에 카테고리 가중치를 적용하여 조절
        # (base_score + category_weight) / 2 와 같이 평균을 내거나, 보정하는 방식으로 적용 가능
        final_score = base_score * (1 + (category_weight - 0.5) * 0.5) # 가중치가 0.5일 때 영향 없고, 1.0일 때 25% 상승, 0.0일 때 25% 하락
        final_score = min(max(final_score, 0.0), 1.0) # 0과 1 사이로 클리핑

        return round(final_score * 100, 2)
