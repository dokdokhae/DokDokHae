import spacy
import re
import os
import json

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
    ##### mongo db 연결 전
    def get_raw_articles(self, filepath):
        with open(filepath, "r", encoding="utf-8") as f:
            lines = f.readlines()
            # articles = f.read()
        articles = "".join(lines[2:])
        print(articles[:100])
        raw_articles = json.loads(articles)
        return raw_articles
        # articles = []
        # for raw in raw_articles:
        #     try:
        #         article = ast.literal_eval(raw)
        #         articles.append(article)
        #     except Exception as e:
        #         print(f"Error parsing article: {e}")
        # return articles
#####
    async def update_article_data(self, article_id, update_fields):
        update_doc = {"$set": update_fields}
        await self.article_colletion.update_one({"_id": article_id}, update_doc)

    def _clean_text(self, text):
        # cleaned_text = re.sub(r'Related:.*\n', '', text, flags=re.IGNORECASE)
        # 이중 줄바꿈을 문단 종료 특수 토큰으로 변경
        cleaned_text = re.sub(r'\n\s*\n', ' <PARAGRAPH_END> ', text, flags=re.IGNORECASE)
        cleaned_text = re.sub(r'\s+', ' ', cleaned_text)
        print(cleaned_text.strip())
        return cleaned_text.strip()
    
    def _process_sentence(self, sentence):
        doc = nlp(sentence)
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
            "translatioin": None,
        }
    
    def process_news_article(self, article):
        title = article.get("title", "")
        print(f"Processing article: {title}")

        try:
            cleaned_content = self._clean_text(article["raw_content"])
            doc = nlp(cleaned_content)

            processed_sentences = []
            text_for_embedding = ""
            sentence_idx = 0

            for sent in doc.sents:
                sentence_text = sent.text.strip()
                if not sentence_text:
                    continue

                if sentence_text == "<PARAGRAPH_END>":
                    processed_sentences.append({
                        "is_paragraph_end": True
                    })
                    continue

                sentence_data = self._process_sentence(sentence_text)
                sentence_data["id"] = sentence_idx

                processed_sentences.append(sentence_data)
                text_for_embedding += " " + sentence_text
                sentence_idx += 1

            article_update = {
                "sentences" : processed_sentences,
                "status": "processed",
            }

            save_txt([article_update], 'processed_articles.txt')

            # await self.update_article_data(article["_id"], article_update)

        except Exception as e:
            print(f"Error cleaning content for article {title}: {e}")

service = WordService(output_dir="output")
articles = service.get_raw_articles("articles.txt")

for article in articles:
    service.process_news_article(article)