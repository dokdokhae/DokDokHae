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
