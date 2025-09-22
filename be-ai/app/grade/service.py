from app.core.logging import logger
from app.db.mongo import get_mongo
from app.core.config import settings


class GradeService:
    def __init__(self):
        self.logger = logger