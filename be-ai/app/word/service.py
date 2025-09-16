import spacy
import re
import os
import json
import asyncio
from datetime import datetime
from app.models.embedding_model import SBERTEmbedder
from app.models.translation_model import PapagoTranslator

try:
    nlp = spacy.load("en_core_web_sm")
except OSError:
    from spacy.cli import download

    download("en_core_web_sm")
    nlp = spacy.load("en_core_web_sm")
def save_txt(articles_to_insert, filename="articles.txt"):
        with open(filename, "w", encoding="utf-8") as f:
            json.dump(articles_to_insert, f, ensure_ascii=False, indent=2)
            f.write("\n")
class WordService:
    # def __init__(self):
    #     self.article_colletion = None

    def __init__(self, output_dir):
        self.output_dir = output_dir
        os.makedirs(self.output_dir, exist_ok=True)
        self.article_collection = None
        self.embedding_model = SBERTEmbedder()
        self.translator = PapagoTranslator()
    ##### mongo db 연결 전
    def get_raw_articles(self, filepath):
        with open(filepath, "r", encoding="utf-8") as f:
            lines = f.readlines()
        articles = "".join(lines[2:])
        print(articles[:100])
        raw_articles = json.loads(articles)
        return raw_articles
#####
    async def update_article_data(self, article_id, update_fields):
        update_doc = {"$set": update_fields}
        await self.article_colletion.update_one({"_id": article_id}, update_doc)

    def _clean_text(self, text):
        cleaned_text = re.sub(r'Related:.*\n', '', text, flags=re.IGNORECASE)
        cleaned_text = re.sub(r'\s+', ' ', cleaned_text)
        paragraphs = re.split(r'\n\s*\n', cleaned_text)

        return [p.strip() for p in paragraphs if p.strip()]
    
    async def _process_sentence(self, sentence, paragraph_end):
        doc = nlp(sentence)
        translation = await self.translator.translate(sentence)
        tokens = []
        for token in doc:
            tokens.append({
                "text": token.text,
                "lemma": token.lemma_,
                "ner_tag": token.ent_type_ if token.ent_type_ else "0",
                "dep_tag": token.dep_,
                "head_token_text": token.head.text,
            })
        return {
            "text": sentence,
            "tokens": tokens,
            "translation": translation,
            "is_paragraph_end": paragraph_end,
        }
    
    async def process_news_article(self, article):
        title = article.get("title", "")
        print(f"Processing article: {title}")

        try:
            # cleaned_content = self._clean_text(article["raw_content"])
            paragraphs = self._clean_text(article["raw_content"])

            processed_sentences = []
            text_for_embedding = ""

            title_data = await self._process_sentence(title, False)
            title_data["sentence_id"] = 0
            processed_sentences.append(title_data)
            text_for_embedding += " " + title

            sentence_id = 1

            for i, paragraph in enumerate(paragraphs):
                doc = nlp(paragraph)

                for j, sent in enumerate(doc.sents):
                    sentence_text = sent.text.strip()
                    if not sentence_text:
                        continue

                    is_paragraph_end = (i == len(paragraphs) -1 and j == len(list(doc.sents)) - 1) or (j == len(list(doc.sents)) -1)

                    sentence_data = await self._process_sentence(sentence_text, is_paragraph_end)

                    sentence_data["sentence_id"] = sentence_id

                    processed_sentences.append(sentence_data)
                    text_for_embedding += " " + sentence_text
                    sentence_id += 1

            embedding_vector = await self.embedding_model.get_embedding(text_for_embedding)

            article_update = {
                "sentences" : processed_sentences,
                "status": "processed",
                "processed_at": datetime.now().isoformat(),
                "embedding_vector": embedding_vector,
            }

            save_txt([article_update], 'processed_articles.txt')

            # await self.update_article_data(article["_id"], article_update)

        except Exception as e:
            print(f"Error cleaning content for article {title}: {e}")

async def main():


    service = WordService(output_dir="output")
    articles = service.get_raw_articles("c:/PJT/S13P21A104/be-ai/articles.txt")

    for article in articles:
        await service.process_news_article(article)

if __name__ == "__main__":
    asyncio.run(main())