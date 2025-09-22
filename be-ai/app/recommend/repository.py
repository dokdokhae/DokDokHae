from typing import Any, Dict, List, Optional, Tuple, Set
from motor.motor_asyncio import AsyncIOMotorDatabase
from datetime import datetime, timezone, timedelta
from bson import ObjectId

from app.recommend.schema import Event, EvaluateRecord, MemberProfile, ArticleCandidate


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

    # Feed Recommendation
    async def get_cold_start_candidates(
        self, 
        categories: List[str], 
        user_level: float, 
        level_margin: float = 10.0,
        limit: int = 100
    ) -> List[ArticleCandidate]:
        """Cold Start용 후보 기사 조회"""
        # 난이도 범위 계산
        min_difficulty = max(0, user_level - level_margin)
        max_difficulty = min(100, user_level + level_margin)
        
        # MongoDB 쿼리: 카테고리 매칭 + 난이도 범위 + 최신순
        match_stage: Dict[str, Any] = {
            "status": "processed",
            "difficulty": {"$gte": min_difficulty, "$lte": max_difficulty},
            "embedding_vector": {"$exists": True, "$ne": []}
        }
        if categories:
            match_stage["category"] = {"$in": categories}

        pipeline = [
            {"$match": match_stage},
            {"$sort": {"published_at": -1, "view_7d": -1}},
            {"$limit": limit}
        ]
        
        cursor = self.db["article"].aggregate(pipeline)
        candidates = []
        async for doc in cursor:
            candidates.append(ArticleCandidate(**doc))
        return candidates

    async def get_warm_start_candidates(
        self, 
        user_vec: List[float], 
        user_level: float, 
        level_margin: float = 10.0,
        limit: int = 100
    ) -> List[ArticleCandidate]:
        """Warm Start용 후보 기사 조회 (FAISS 대신 코사인 유사도로)"""
        # 난이도 범위 계산
        min_difficulty = max(0, user_level - level_margin)
        max_difficulty = min(100, user_level + level_margin)
        
        # MongoDB에서 후보 기사들 조회
        pipeline = [
            {
                "$match": {
                    "status": "processed",
                    "difficulty": {"$gte": min_difficulty, "$lte": max_difficulty},
                    "embedding_vector": {"$exists": True, "$ne": []}
                }
            },
            {"$limit": limit * 2}  # 더 많이 가져와서 유사도 계산 후 필터링
        ]
        
        cursor = self.db["article"].aggregate(pipeline)
        candidates = []
        async for doc in cursor:
            candidates.append(ArticleCandidate(**doc))
        return candidates

    async def get_latest_processed_articles(self, limit: int = 50) -> List[ArticleCandidate]:
        """후보가 없을 때 사용할 최신 처리 문서 폴백."""
        pipeline = [
            {"$match": {"status": "processed", "embedding_vector": {"$exists": True, "$ne": []}}},
            {"$sort": {"published_at": -1}},
            {"$limit": limit}
        ]
        cursor = self.db["article"].aggregate(pipeline)
        candidates: List[ArticleCandidate] = []
        async for doc in cursor:
            candidates.append(ArticleCandidate(**doc))
        return candidates

    async def get_recent_read_articles(self, member_id: int, days: int = 7) -> Set[ObjectId]:
        """최근 읽은 기사 ID 목록 조회 (Set 반환으로 O(1) 조회 성능)"""
        cutoff_date = datetime.now(timezone.utc) - timedelta(days=days)
        
        pipeline = [
            {
                "$match": {
                    "member_id": member_id,
                    "event_type": {"$in": ["OPEN", "READ_COMPLETE"]},
                    "timestamp": {"$gte": cutoff_date},
                    "article_id": {"$ne": None}
                }
            },
            {
                "$group": {
                    "_id": "$article_id"
                }
            }
        ]
        
        cursor = self.db["event"].aggregate(pipeline)
        article_ids = set()
        async for doc in cursor:
            article_ids.add(doc["_id"])
        return article_ids

    async def get_user_liked_articles(self, member_id: int) -> Set[ObjectId]:
        """사용자가 좋아요한 기사 ID 목록 조회 (Set 반환으로 O(1) 조회 성능)"""
        pipeline = [
            {
                "$match": {
                    "member_id": member_id,
                    "event_type": "LIKE",
                    "article_id": {"$ne": None}
                }
            },
            {
                "$group": {
                    "_id": "$article_id"
                }
            }
        ]
        
        cursor = self.db["event"].aggregate(pipeline)
        article_ids = set()
        async for doc in cursor:
            article_ids.add(doc["_id"])
        return article_ids

    async def get_article_metadata(self, article_ids: List[ObjectId]) -> Dict[ObjectId, Dict[str, Any]]:
        """기사 메타데이터 일괄 조회 (author, 대표 이미지 포함)"""
        cursor = self.db["article"].find(
            {"_id": {"$in": article_ids}},
            {
                "_id": 1,
                "title": 1,
                "published_at": 1,
                "category": 1,
                "difficulty": 1,
                "view_7d": 1,
                "like_7d": 1,
                "grade_7d": 1,
                "thumbnail": 1,
                "url": 1,
                "author": 1,
                "urlToImage": 1,
                "sentences": 1,
            }
        )
        
        metadata = {}
        async for doc in cursor:
            metadata[doc["_id"]] = doc
        return metadata
