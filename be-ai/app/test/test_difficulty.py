import json
from app.models.difficulty_rating_model import DifficultyMeter

# filepath: c:\PJT\S13P21A104\be-ai\test_difficulty.py

def test_difficulty_from_file(filepath="c:/PJT/S13P21A104/be-ai/processed_articles.txt"):
    with open(filepath, "r", encoding="utf-8") as f:
        articles = json.load(f)

    meter = DifficultyMeter()

    for idx, article in enumerate(articles):
        sentences = article.get("sentences", [])
        score = meter.calculate_difficulty(sentences)
        print(f"Article {idx} difficulty score: {score}")

if __name__ == "__main__":
    test_difficulty_from_file()