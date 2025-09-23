from typing import Any, Dict, List, Optional
from motor.motor_asyncio import AsyncIOMotorDatabase
from datetime import datetime, timezone
from bson import ObjectId

from app.recommend.schema import Event, EvaluateRecord, MemberProfile


class RecommendRepository:
    def __init__(self, db: AsyncIOMotorDatabase):
        self.db = db

    # Event
    async def insert_event(self, event: Event) -> None:
        await self.db["event"].insert_one(event.model_dump())

    # Article
    async def find_article_vector(self, article_id: ObjectId) -> Optional[List[float]]:
        doc = await self.db["article"].find_one(
            {"_id": article_id}, {"_id": 0, "embedding_vector": 1}
        )
        if not doc:
            return None
        return doc.get("embedding_vector")

    # Evaluate
    async def find_article_evaluate(self, member_id: int, article_id: ObjectId) -> Optional[EvaluateRecord]:
        doc = await self.db["evaluate"].find_one({
            "member_id": member_id,
            "article_id": article_id
        })
        if not doc:
            return None
        return EvaluateRecord(**doc)

    # Member Profile
    async def get_member_profile(self, member_id: int) -> Optional[MemberProfile]:
        doc = await self.db["member_profile"].find_one({"member_id": member_id}, {"_id": 0})
        if not doc:
            return None
        return MemberProfile(**doc)

    async def create_member_profile(self, profile: MemberProfile) -> None:
        await self.db["member_profile"].insert_one(profile.model_dump())

    async def update_member_profile(self, member_id: int, updates: Dict[str, Any]) -> int:
        updates["updated_at"] = datetime.now(timezone.utc)
        result = await self.db["member_profile"].update_one(
            {"member_id": member_id}, {"$set": updates}
        )
        return result.matched_count
