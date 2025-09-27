from pydantic_settings import BaseSettings, SettingsConfigDict
import os

class Settings(BaseSettings):
    APP_NAME: str = "dokdokhae"

    MONGO_URI: str
    MONGO_DB: str

    MYSQL_URL: str

    GUARDIAN_KEY: str

    REDIS_HOST: str
    REDIS_PORT: int
    REDIS_DB: int
    REDIS_PASSWORD: str

    NAVER_CLIENT_ID: str
    NAVER_CLIENT_SECRET: str

    GEMINI_API_KEY: str

    GCP_PROJECT_ID: str

    GMS_KEY: str
    
    # JWT 설정
    JWT_SECRET_KEY: str
    JWT_ALGORITHM: str = "HS512"
    
    RECOMMEND_LEVEL_MARGIN: float = 10.0
    RECOMMEND_DEFAULT_CATEGORIES: list[str] = [
        'News & Politics',
        'Business & Economy',
        'Science & Technology',
        'Culture & Arts',
        'Sports',
        'Lifestyle & Health',
        'Society',
        'Opinion',
    ]

    model_config = SettingsConfigDict(
        env_file=f".env.{os.getenv('ENV', 'dev')}",
        env_file_encoding="utf-8",
        extra="ignore"
    )

settings = Settings()