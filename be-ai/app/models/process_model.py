import spacy
import re
from bs4 import BeautifulSoup
from app.models.translation_model import PapagoTranslator, GeminiTranslator
from app.news.schema import Translation

try:
    nlp = spacy.load("en_core_web_sm")
except OSError:
    from spacy.cli import download
    download("en_core_web_sm")
    nlp = spacy.load("en_core_web_sm")

class Preprocessor:
    # def __init__(self, translator: PapagoTranslator):
    def __init__(self, translator: GeminiTranslator):
        self.translator = translator

    async def parse_html(self, text):
        soup = BeautifulSoup(text, "html.parser")
        paragraphs = [p.get_text().strip() for p in soup.find_all("p")]
        formatted_content = "\n\n".join(paragraphs)
        return formatted_content
    
    async def clean_text(self, text):
        cleaned_text = re.sub(r'Related:.*\n', '', text, flags=re.IGNORECASE)
        cleaned_text = re.sub(r'\s+', ' ', cleaned_text)
        paragraphs = re.split(r'\n\s*\n', cleaned_text)

        return [p.strip() for p in paragraphs if p.strip()]
    
    # async def split_sentence(self, clean_text):
    #     pass

    async def process_sentence(self, sentence, paragraph_end):
        doc = nlp(sentence)
        # translation = await self.translator.translate(sentence)
        translate_response: Translation = await self.translator.gemini_translate(sentence)
        translation = translate_response.translation
        tokens = []
        for token in doc:
            tokens.append({
                "text": token.text,
                "lemma": token.lemma_,
                "ner_tag": token.ent_type_ if token.ent_type_ else "O",
                "dep_tag": token.dep_,
                "head_token_text": token.head.text,
            })
        return {
            "text": sentence,
            "tokens": tokens,
            "translation": translation,
            "is_paragraph_end": paragraph_end,
        }