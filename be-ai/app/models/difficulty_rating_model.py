from app.word.repository import VocabRepository

class DifficultyMeter:
    def __init__(self, repo: VocabRepository):
        self.repo = repo
        self.cerf_vocab = None
        self.common_words = {"the", "a", "an", "is", "are", "be", "was", "were", "of", "in", "to", "for", "with", "on", "at", "as", "by", "that", "which"}
        
    async def load_cerf_vocab(self):
        self.cerf_vocab = await self.repo.get_cefr_vocab()

    def _calculate_lexical_difficulty(self, sentences):
        total_words = 0
        common_word_count = 0
        vocab = []

        for sentence in sentences:
            tokens = sentence.get("tokens", [])
            total_words += len(tokens)
            vocab.extend([token['lemma'] for token in tokens])
            for token in tokens:
                if token['lemma'] in self.common_words:
                    common_word_count += 1

        if total_words == 0:
            return 0.0
        
        common_word_ratio = common_word_count / total_words
    
        unique_words = len(set(vocab))
        ttr = unique_words / total_words if total_words > 0 else 0

        difficult_count = 0
        for word in vocab:
            if word in self.cerf_vocab and self.cerf_vocab[word] in ["B2", "C1", "C2"]:
                difficult_count += 1
        difficult_word_ratio = difficult_count / total_words if total_words > 0 else 0

        score = (1 - common_word_ratio) * 0.4 + (1 - ttr) * 0.3 + (difficult_word_ratio) * 0.3
        # score = (1 - common_word_ratio) * 0.6 + ttr * 0.4
        return min(max(score, 0.0), 1.0)

    def _calculate_syntactic_difficulty(self, sentences):
        total_sentences = len(sentences)
        total_words = 0
        total_clauses = 0
        
        for sentence in sentences:
            total_words += len(sentence.get("tokens", []))

            for token in sentence.get("tokens", []):
                if token['dep_tag'] in ['cc', 'advcl', 'relcl', 'csubj', 'xcomp']:
                    total_clauses += 1

        avg_sentence_length = total_words / total_sentences if total_sentences > 0 else 0

        length_score = min(avg_sentence_length / 30, 1.0)
        clause_score = min(total_clauses / total_sentences, 1.0)

        return (length_score * 0.5) + (clause_score * 0.5)
        
    def _calculate_ner_difficulty(self, sentences):
        total_words = 0
        named_entity_count = 0

        for sentence in sentences:
            tokens = sentence.get("tokens", [])
            total_words += len(tokens)
            for token in tokens:
                if token['ner_tag'] != "O":
                    named_entity_count += 1

        if total_words == 0:
            return 0.0
        
        ner_ratio = named_entity_count / total_words
        return ner_ratio
    
    def calculate_difficulty(self, sentences: dict):
        lexical_difficulty = self._calculate_lexical_difficulty(sentences)
        syntactic_difficulty = self._calculate_syntactic_difficulty(sentences)
        ner_difficulty = self._calculate_ner_difficulty(sentences)

        final_score = (lexical_difficulty * 0.4) + (syntactic_difficulty * 0.4) + (ner_difficulty * 0.2)

        return round(final_score * 100, 2)
