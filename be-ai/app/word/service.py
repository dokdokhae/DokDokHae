import spacy
import asyncio
from datetime import datetime, timezone
from app.models.embedding_model import SBERTEmbedder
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
            
        