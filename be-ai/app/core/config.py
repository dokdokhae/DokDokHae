from pydantic_settings import BaseSettings, SettingsConfigDict
import os

class Settings(BaseSettings):
    APP_NAME: str = "dokdokhae"

    MONGO_URI: str
    MONGO_DB: str

    MYSQL_URL: str

    GUARDIAN_KEY: str
    JWT_SECRET: str

    REDIS_HOST: str
    REDIS_PORT: int
    REDIS_DB: int

    NAVER_CLIENT_ID: str
    NAVER_CLIENT_SECRET: str

    GEMINI_API_KEY: str

    model_config = SettingsConfigDict(
        env_file=f".env.{os.getenv('ENV', 'dev')}",
        env_file_encoding="utf-8",
    )

settings = Settings()