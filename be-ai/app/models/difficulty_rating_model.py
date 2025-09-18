class DifficultyMeter:
    def __init__(self):
        self.common_words = {"the", "a", "an", "is", "are", "be", "was", "were", "of", "in", "to", "for", "with", "on", "at", "as", "by", "that", "which"}

    def _calculate_lexical_difficulty(self, sentences):
        total_words = 0
        common_word_count = 0

        for sentence in sentences:
            tokens = sentence.get("tokens", [])
            total_words += len(tokens)
            for token in tokens:
                if token['lemma'] in self.common_words:
                    common_word_count += 1

        if total_words == 0:
            return 0.0
        
        common_word_ratio = common_word_count / total_words
        return 1 - common_word_ratio