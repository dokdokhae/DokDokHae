from typing import Any, Dict, List, Optional, Tuple, Set
from sqlalchemy import text
from app.db.mysql import engine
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
            {"$sort": {"popularity_score": -1, "published_at": -1}},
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
                    "difficulty": {"$gte": min_difficulty, "$lte": max_difficulty}
                }
            },
            {"$sort": {"popularity_score": -1, "published_at": -1}},
            {"$limit": limit * 2}
        ]
        
        cursor = self.db["article"].aggregate(pipeline)
        candidates = []
        async for doc in cursor:
            candidates.append(ArticleCandidate(**doc))
        return candidates

    async def get_latest_processed_articles(self, limit: int = 50) -> List[ArticleCandidate]:
        """후보가 없을 때 사용할 최신 처리 문서 폴백."""
        pipeline = [
            {"$match": {"status": "processed"}},
            {"$sort": {"popularity_score": -1, "published_at": -1}},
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
        """기사 메타데이터 일괄 조회 (대표 이미지 포함)"""
        cursor = self.db["article"].find(
            {"_id": {"$in": article_ids}},
            {
                "_id": 1,
                "title": 1,
                "published_at": 1,
                "category": 1,
                "difficulty": 1,
                "exp": 1,
                "view_7d": 1,
                "like_7d": 1,
                "grade_7d": 1,
                "url_to_image": 1,
                "url": 1,
                "sentences": 1,
            }
        )
        
        metadata = {}
        async for doc in cursor:
            metadata[doc["_id"]] = doc
        return metadata

    async def get_liked_article_ids(self, member_id: int, article_ids: List[str]) -> Set[str]:
        """ARTICLE_LIKE 테이블에서 사용자가 좋아요한 기사 ID 집합을 조회한다.

        Args:
            member_id: 사용자 ID
            article_ids: 확인할 기사 ID 문자열 목록 (Mongo _id 문자열)
        Returns:
            Set[str]: 좋아요한 article_id 문자열 집합
        """
        if not article_ids:
            return set()
        ids_tuple = tuple(set(article_ids))
        placeholders = ",".join([":id_" + str(i) for i in range(len(ids_tuple))])
        sql = text(
            f"""
            SELECT article_id
            FROM article_like
            WHERE member_id = :member_id
              AND article_id IN ({placeholders})
            """
        )
        params: Dict[str, Any] = {"member_id": member_id}
        for i, aid in enumerate(ids_tuple):
            params[f"id_{i}"] = aid
        liked: Set[str] = set()
        with engine.connect() as conn:
            result = conn.execute(sql, params)
            for row in result:
                liked.add(str(row[0]))
        return liked

    async def get_read_article_ids(self, member_id: int, article_ids: List[ObjectId]) -> Set[ObjectId]:
        """evaluate 컬렉션에서 사용자가 채점(=읽음)한 기사 ID 집합을 조회한다."""
        if not article_ids:
            return set()
        cursor = self.db["evaluate"].find(
            {"member_id": member_id, "article_id": {"$in": article_ids}}, {"_id": 0, "article_id": 1}
        )
        read_ids: Set[ObjectId] = set()
        async for doc in cursor:
            aid = doc.get("article_id")
            if aid is not None:
                read_ids.add(aid)
        return read_ids

    async def aggregate_recent_event_counts(self, days: int = 7) -> Dict[ObjectId, Dict[str, int]]:
        """최근 N일 간 기사별 OPEN/LIKE/GRADE 이벤트 건수를 집계한다.

        Returns:
            Dict[ObjectId, Dict[str, int]]: { article_id: {"view_7d": int, "like_7d": int, "grade_7d": int} }
        """
        cutoff_date = datetime.now(timezone.utc) - timedelta(days=days)

        pipeline: List[Dict[str, Any]] = [
            {
                "$match": {
                    "timestamp": {"$gte": cutoff_date},
                    "event_type": {"$in": ["OPEN", "LIKE", "GRADE"]},
                    "article_id": {"$ne": None},
                }
            },
            {
                "$group": {
                    "_id": {
                        "article_id": "$article_id",
                        "event_type": "$event_type",
                    },
                    "count": {"$sum": 1},
                }
            },
            {
                "$group": {
                    "_id": "$_id.article_id",
                    "view_7d": {
                        "$sum": {
                            "$cond": [
                                {"$eq": ["$_id.event_type", "OPEN"]},
                                "$count",
                                0,
                            ]
                        }
                    },
                    "like_7d": {
                        "$sum": {
                            "$cond": [
                                {"$eq": ["$_id.event_type", "LIKE"]},
                                "$count",
                                0,
                            ]
                        }
                    },
                    "grade_7d": {
                        "$sum": {
                            "$cond": [
                                {"$eq": ["$_id.event_type", "GRADE"]},
                                "$count",
                                0,
                            ]
                        }
                    },
                }
            },
        ]

        cursor = self.db["event"].aggregate(pipeline)
        results: Dict[ObjectId, Dict[str, int]] = {}
        async for doc in cursor:
            results[doc["_id"]] = {
                "view_7d": int(doc.get("view_7d", 0) or 0),
                "like_7d": int(doc.get("like_7d", 0) or 0),
                "grade_7d": int(doc.get("grade_7d", 0) or 0),
            }
        return results

    async def bulk_update_article_popularity(self, updates: Dict[ObjectId, Dict[str, Any]]) -> int:
        """articles(=article) 컬렉션의 인기 지표와 점수를 벌크 업데이트한다.

        Args:
            updates: { article_id: {"view_7d": int, "like_7d": int, "grade_7d": int, "popularity_score": float, "popularity_updated_at": datetime} }

        Returns:
            int: 업데이트 대상 문서 수 (matched 기준)
        """
        if not updates:
            return 0

        from pymongo import UpdateOne  # lazy import to avoid hard dependency at module import time

        ops: List[UpdateOne] = []
        for aid, fields in updates.items():
            set_fields = {k: v for k, v in fields.items() if v is not None}
            if not set_fields:
                continue
            ops.append(
                UpdateOne({"_id": aid}, {"$set": set_fields})
            )

        if not ops:
            return 0

        result = await self.db["article"].bulk_write(ops, ordered=False)
        # result.matched_count includes matched, modified_count includes actually changed
        return int(result.matched_count)

    async def reset_recent_popularity(self, now: datetime, match_filter: Optional[Dict[str, Any]] = None) -> int:
        """최근 7일 집계 전 초기화: 매칭된 문서들의 *_7d 및 popularity_score를 0으로 리셋.

        기본적으로 처리 완료 기사(status=="processed")만 대상으로 한다.

        Args:
            now: 업데이트 타임스탬프
            match_filter: 추가 필터 (없으면 {"status": "processed"})

        Returns:
            int: 수정된 문서 수
        """
        if match_filter is None:
            match_filter = {"status": "processed"}

        result = await self.db["article"].update_many(
            match_filter,
            {
                "$set": {
                    "view_7d": 0,
                    "like_7d": 0,
                    "grade_7d": 0,
                    "popularity_score": 0.0,
                    "popularity_updated_at": now,
                }
            },
        )
        return int(result.modified_count)
