from pydantic import BaseSettings
import os

class Settings(BaseSettings):
    APP_NAME: str = "dokdokhae"

    MONGO_URI: str
    MONGO_DB: str

    MYSQL_URL: str

    class Config:
        env_file = f".env.{os.getenv('ENV', 'dev')}"

settings = Settings()