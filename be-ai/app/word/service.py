import spacy
import asyncio
from fastapi import Depends
from motor.motor_asyncio import AsyncIOMotorDatabase
from datetime import datetime, timezone
from app.models.embedding_model import SBERTEmbedder
from app.models.translation_model import PapagoTranslator
from app.models.process_model import Preprocessor
from app.models.difficulty_rating_model import DifficultyMeter
from app.core.logging import logger
from app.news.repository import ArticleRepository

try:
    nlp = spacy.load("en_core_web_sm")
except OSError:
    from spacy.cli import download

    download("en_core_web_sm")
    nlp = spacy.load("en_core_web_sm")
# def save_txt(articles_to_insert, filename="articles.txt"):
#         with open(filename, "w", encoding="utf-8") as f:
#             json.dump(articles_to_insert, f, ensure_ascii=False, indent=2)
#             f.write("\n")
class WordService:
    def __init__(
        self,
        repo: ArticleRepository,
        embedding_model: SBERTEmbedder,
        preprocessor: Preprocessor,
        difficulty_meter: DifficultyMeter
    ):
        self.repo = repo
        self.embedding_model = embedding_model
        self.preprocessor = preprocessor
        self.difficulty_meter = difficulty_meter


    # async def get_raw_articles(self):
    #     article_collection = (await get_mongo())["article"]
    #     cursor = article_collection.find({"status": "raw"})
    #     raw_articles = []
    #     async for article in cursor:
    #         raw_articles.append(article)
    #     return raw_articles

    # async def update_article_data(self, article_id, update_fields):
    #     article_collection = (await get_mongo())["article"]
    #     update_doc = {"$set": update_fields}
    #     await article_collection.update_one({"_id": article_id}, update_doc)

    # def _clean_text(self, text):
    #     cleaned_text = re.sub(r'Related:.*\n', '', text, flags=re.IGNORECASE)
    #     cleaned_text = re.sub(r'\s+', ' ', cleaned_text)
    #     paragraphs = re.split(r'\n\s*\n', cleaned_text)

    #     return [p.strip() for p in paragraphs if p.strip()]
    
    # async def _process_sentence(self, sentence, paragraph_end):
    #     doc = nlp(sentence)
    #     translation = await self.translator.translate(sentence)
    #     tokens = []
    #     for token in doc:
    #         tokens.append({
    #             "text": token.text,
    #             "lemma": token.lemma_,
    #             "ner_tag": token.ent_type_ if token.ent_type_ else "0",
    #             "dep_tag": token.dep_,
    #             "head_token_text": token.head.text,
    #         })
    #     return {
    #         "text": sentence,
    #         "tokens": tokens,
    #         "translation": translation,
    #         "is_paragraph_end": paragraph_end,
    #     }
    
    async def process_news_article(self, article):
        title = article.get("title", "")
        logger.info(f"Processing article: {title}")

        try:
            paragraphs = await self.preprocessor.clean_text(article["raw_content"])

            processed_sentences = []
            text_for_embedding = ""

            title_data = await self.preprocessor.process_sentence(title, False)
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

                    sentence_data = await self.preprocessor.process_sentence(sentence_text, is_paragraph_end)

                    sentence_data["sentence_id"] = sentence_id

                    processed_sentences.append(sentence_data)
                    text_for_embedding += " " + sentence_text
                    sentence_id += 1

            embedding_vector = await self.embedding_model.get_embedding(text_for_embedding)
            difficulty = self.difficulty_meter.calculate_difficulty(processed_sentences)

            article_update = {
                "sentences" : processed_sentences,
                "status": "processed",
                "processed_at": datetime.now(timezone.utc).isoformat(),
                "embedding_vector": embedding_vector,
                "difficulty": difficulty
            }

            await self.repo.update_article_data(article["_id"], article_update)

        except Exception as e:
            logger.error(f"Error cleaning content for article {title}: {e}")

    # async def process_raw_articles(self):
    #     articles = await self.repo.get_raw_articles()
    #     if not articles:
    #         logger.info("전처리할 기사가 없습니다")
    #         return
        
    #     for article in articles:
    #         await self.process_news_article(article)
    async def process_raw_articles(self, max_concurrency: int = 5):
        articles = await self.repo.get_raw_articles()
        if not articles:
            logger.info("전처리할 기사가 없습니다")
            return

        semaphore = asyncio.Semaphore(max_concurrency)

        async def process(a):
            async with semaphore:
                await self.process_news_article(a)

        await asyncio.gather(*(process(a) for a in articles))
        logger.info("Finished processing all articles")
            
        