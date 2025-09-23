from __future__ import annotations

from typing import Dict
from datetime import datetime, timezone

from bson import ObjectId

from app.recommend.repository import RecommendRepository
from app.recommend.scoring import normalize_popularity


async def compute_and_update_popularity(repo: RecommendRepository, days: int = 7) -> int:
    """
    최근 N일(기본 7일) 이벤트를 집계하여 기사별 인기도 점수를 계산하고, 
    article 컬렉션의 view_7d / like_7d / grade_7d / popularity_score / popularity_updated_at를 업데이트한다.

    Returns:
        int: 업데이트된(매칭된) 문서 수
    """
    # 0) 초기화: 7일 내 이벤트 없는 문서도 스코어를 0으로 리셋
    now = datetime.now(timezone.utc)
    await repo.reset_recent_popularity(now)

    # 1) 최근 N일 이벤트 집계 (OPEN / LIKE / GRADE)
    counts = await repo.aggregate_recent_event_counts(days=days)

    # 2) 정규화 및 점수 계산 → 업데이트 페이로드 준비
    updates: Dict[ObjectId, Dict[str, object]] = {}
    for aid, c in counts.items():
        v = int(c.get("view_7d", 0) or 0)
        l = int(c.get("like_7d", 0) or 0)
        g = int(c.get("grade_7d", 0) or 0)

        score = normalize_popularity(v, l, g)
        updates[aid] = {
            "view_7d": v,
            "like_7d": l,
            "grade_7d": g,
            "popularity_score": float(score),
            "popularity_updated_at": now,
        }

    # 3) 벌크 업데이트
    updated = await repo.bulk_update_article_popularity(updates)
    return updated


