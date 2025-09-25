from __future__ import annotations

from typing import List, Tuple, Optional, Dict, Any
from datetime import datetime, timezone
from math import isfinite, exp
from bson import ObjectId

from app.recommend.schema import MemberProfile, ArticleCandidate
from app.core.config import settings
from app.recommend.dto.response import (
    FeedArticle,
    FeedResponse,
    PaginationInfo,
    DebugFeedArticle,
    DebugFeedResponse,
)
from app.recommend.repository import RecommendRepository
from app.recommend.scoring import compute_article_score, cosine_similarity, normalize_popularity
from app.core.logging import logger
from fastapi import HTTPException, status


class RecommendService:
    """추천 서비스 - 비즈니스 로직 담당"""
    
    def __init__(self, repository: RecommendRepository):
        self.repository = repository

    async def get_or_create_member_profile(self, member_id: int) -> MemberProfile:
        """
        사용자 프로필을 조회하고, 없으면 기본 프로필을 생성하여 반환
        """
        profile = await self.repository.get_member_profile(member_id)
        if not profile:
            profile = MemberProfile(member_id=member_id)
            await self.repository.create_member_profile(profile)
        return profile

    async def update_or_create_member_profile(self, member_id: int, updates: Dict[str, Any]) -> None:
        """
        사용자 프로필을 업데이트하고, 없으면 새로 생성
        """
        # 먼저 업데이트 시도
        updated = await self.repository.update_member_profile(member_id, updates)
        if updated == 0:  # 매칭 없음 → 생성
            # 새로 생성
            profile = MemberProfile(member_id=member_id, **updates)
            await self.repository.create_member_profile(profile)

    def update_user_vec(
        self,
        prev_vec: List[float],
        prev_count: float,
        article_vec: List[float],
        weight: float
    ) -> tuple[List[float], float]:
        """
        사용자의 취향 벡터(user_vec)를 새 기사 벡터(article_vec)를 반영하여 갱신한다.
        로직: 가중 평균 (weighted average)
        """

        # article_vec이 없거나, weight가 잘못된 경우 → 그대로 반환
        if not article_vec or not isfinite(weight):
            return prev_vec, prev_count

        # 유저 벡터가 아직 없는 경우 → 이번 기사 벡터로 초기화
        # 이때 weight만큼 누적 카운트로 설정
        if not prev_vec or prev_count <= 0:
            return list(article_vec), float(weight)

        # 새로운 총 가중치 = 기존 누적 카운트 + 이번 이벤트의 weight
        # 최소값을 1.0으로 강제하여 완전 리셋 방지
        new_count = max(1.0, prev_count + weight)

        # 두 벡터 길이가 혹시 다를 경우 → 공통 차원까지만 계산
        length = min(len(prev_vec), len(article_vec))

        # 각 차원별로 가중 평균 계산
        # (기존 평균*기존가중치 + 새 값*새가중치) / 총가중치
        new_vec = [
            (prev_vec[i] * prev_count + article_vec[i] * weight) / new_count
            for i in range(length)
        ]

        return new_vec, new_count

    def update_user_level_score(
        self,
        prev_score: float,
        prev_count: int,
        estimated_skill: float
    ) -> tuple[float, int]:
        """
        채점(GRADE) 이벤트 기반으로 추정된 실력 점수를
        사용자 level_score(0~100)에 반영한다.
        로직: 러닝 평균 (running average)
        """

        # 추정된 점수를 안전하게 0~100 범위로 클리핑
        s = max(0.0, min(100.0, float(estimated_skill)))

        # 아직 점수가 없으면 → 첫 점수로 초기화
        if prev_count <= 0:
            return s, 1

        # 새로운 총 개수 = 기존 개수 + 1
        new_count = prev_count + 1

        # 누적 평균 업데이트
        new_score = (prev_score * prev_count + s) / new_count

        # 최종 점수를 0~100 범위로 강제
        new_score = max(0.0, min(100.0, new_score))
        return new_score, new_count

    async def save_level_test_result(self, member_id: int, *, score: int, categories: Optional[List[str]] = None) -> None:
        """
        레벨 테스트 결과를 사용자 프로필에 반영한다.
        - level_score, level_count 러닝 평균 갱신
        - 카테고리는 시스템 설정의 기본 카테고리 사용
        프로필이 없으면 생성한다.
        """
        profile = await self.get_or_create_member_profile(member_id)

        # 레벨 테스트는 최초 1회만 허용
        if (profile.level_count or 0) > 0:
            raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="레벨 테스트는 이미 완료되었습니다.")
        updated_level_score, updated_level_count = self.update_user_level_score(
            prev_score=profile.level_score or 0.0,
            prev_count=profile.level_count or 0,
            estimated_skill=float(score),
        )

        updates: Dict[str, Any] = {
            "level_score": updated_level_score,
            "level_count": updated_level_count,
        }

        # 카테고리 처리:
        # - None이면 기본 카테고리 저장
        # - 값이 있으면 기본 카테고리 목록에 포함되는지 검증 후 저장
        if categories is None:
            updates["categories"] = settings.RECOMMEND_DEFAULT_CATEGORIES
        else:
            base_set = set(settings.RECOMMEND_DEFAULT_CATEGORIES)
            normalized: List[str] = []
            for c in categories:
                if not isinstance(c, str):
                    raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="카테고리는 문자열 배열이어야 합니다.")
                name = c.strip()
                if not name:
                    continue
                if name not in base_set:
                    raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=f"유효하지 않은 카테고리: {name}")
                if name not in normalized:
                    normalized.append(name)
            updates["categories"] = normalized if normalized else settings.RECOMMEND_DEFAULT_CATEGORIES

        await self.update_or_create_member_profile(member_id, updates)

    async def get_feed(self, member_id: int, page: int, size: int) -> FeedResponse:
        """일반 피드 응답 생성 (breakdown 미포함)."""
        articles, _, pagination = await self._build_feed_core(member_id, page, size)
        return self._to_feed_response(articles, pagination)

    async def get_feed_debug(self, member_id: int, page: int, size: int) -> DebugFeedResponse:
        """디버그 피드 응답 생성 (breakdown 포함)."""
        _, slice_items, pagination = await self._build_feed_core(member_id, page, size)
        return self._to_debug_response(slice_items, pagination)

    async def _build_feed_core(
        self, member_id: int, page: int, size: int
    ) -> tuple[List[FeedArticle], List[tuple[FeedArticle, dict, float]], PaginationInfo]:
        # 1) 프로필 및 분기
        profile = await self.get_or_create_member_profile(member_id)
        is_cold_start = not profile.user_vec or profile.read_count == 0
        level_margin = self._get_level_margin()

        # 2) 후보 선택 → 필터링
        candidates = await self._select_candidates(profile, size, level_margin, is_cold_start)
        recent_read = await self.repository.get_recent_read_articles(member_id, days=7)
        unique_candidates = self._filter_and_dedupe(candidates, recent_read)

        # 응답 필드용 조회: articleRead/articleLike (후보 기준)
        read_ids = await self.repository.get_read_article_ids(member_id, [c.id for c in unique_candidates])
        liked_ids_str = await self.repository.get_liked_article_ids(member_id, [str(c.id) for c in unique_candidates])
        liked_articles = {c.id for c in unique_candidates if str(c.id) in liked_ids_str}
        recent_read = set(read_ids)

        # 3) 스코어링
        scored_items = self._score_candidates_weighted(
            profile=profile,
            candidates=unique_candidates,
            use_similarity=not is_cold_start,
            liked_articles=liked_articles,
            recent_read=recent_read,
        )

        # 4) 페이지네이션 조립
        articles, slice_items, pagination = self._paginate_and_build(scored_items, page, size)
        return articles, slice_items, pagination

    def _remove_duplicate_articles(self, candidates: List[ArticleCandidate], threshold: float = 0.8) -> List[ArticleCandidate]:
        """
        제목 유사도 기반으로 중복 기사 제거
        
        Args:
            candidates: 후보 기사 목록
            threshold: 유사도 임계값 (0~1)
        
        Returns:
            중복이 제거된 기사 목록
        """
        if not candidates:
            return []
        
        unique_articles = []
        seen_titles = set()
        
        for candidate in candidates:
            # 간단한 제목 정규화 (소문자, 공백 제거)
            normalized_title = candidate.title.lower().strip()
            
            # 완전히 동일한 제목이면 제외
            if normalized_title in seen_titles:
                continue
            
            # 유사한 제목이 있는지 확인 (간단한 문자열 유사도)
            is_duplicate = False
            for seen_title in seen_titles:
                if self._calculate_title_similarity(normalized_title, seen_title) > threshold:
                    is_duplicate = True
                    break
            
            if not is_duplicate:
                unique_articles.append(candidate)
                seen_titles.add(normalized_title)
        
        return unique_articles

    def _calculate_title_similarity(self, title1: str, title2: str) -> float:
        """
        두 제목의 유사도 계산 (간단한 Jaccard 유사도)
        
        Args:
            title1: 첫 번째 제목
            title2: 두 번째 제목
        
        Returns:
            유사도 (0~1)
        """
        words1 = set(title1.split())
        words2 = set(title2.split())
        
        if not words1 and not words2:
            return 1.0
        if not words1 or not words2:
            return 0.0
        
        intersection = len(words1.intersection(words2))
        union = len(words1.union(words2))
        
        return intersection / union if union > 0 else 0.0

    def _get_level_margin(self) -> float:
        """난이도 매칭 허용 오차 반환"""
        return settings.RECOMMEND_LEVEL_MARGIN

    def _get_user_categories(self, profile: MemberProfile) -> List[str]:
        """사용자 카테고리 반환 (기본값 포함)"""
        return profile.categories or settings.RECOMMEND_DEFAULT_CATEGORIES

    def _build_preview_content(self, sentences: Optional[List[dict]]) -> str:
        """문장 리스트에서 2~3문장 미리보기 텍스트 생성"""
        if not sentences:
            return ""
        texts: List[str] = []
        for s in sentences:
            t = s.get("text") if isinstance(s, dict) else None
            if t:
                texts.append(t.strip())
            if len(texts) >= 3:
                break
        return " ".join(texts[:3])

    async def _select_candidates(
        self,
        profile: MemberProfile,
        size: int,
        level_margin: float,
        is_cold_start: bool,
    ) -> List[ArticleCandidate]:
        if is_cold_start:
            candidates = await self.repository.get_cold_start_candidates(
                categories=self._get_user_categories(profile),
                user_level=profile.level_score,
                level_margin=level_margin,
                limit=size * 5,
            )
        else:
            candidates = await self.repository.get_warm_start_candidates(
            user_vec=profile.user_vec,
            user_level=profile.level_score,
            level_margin=level_margin,
            limit=size * 5,
            )
            ranked: List[tuple[ArticleCandidate, float]] = []
            for c in candidates:
                if c.embedding_vector:
                    ranked.append((c, cosine_similarity(profile.user_vec, c.embedding_vector)))
            ranked.sort(key=lambda x: x[1], reverse=True)
            candidates = [c for c, _ in ranked[: size * 3]]

        # 폴백: 후보가 비면 최신 processed 문서 일부 반환
        if not candidates:
            candidates = await self.repository.get_latest_processed_articles(limit=size * 3)

        return candidates

    def _filter_candidates(self, candidates: List[ArticleCandidate], recent_read: set) -> List[ArticleCandidate]:
        return [c for c in candidates if c.id not in recent_read]

    def _filter_and_dedupe(self, candidates: List[ArticleCandidate], recent_read: set) -> List[ArticleCandidate]:
        return self._remove_duplicate_articles(self._filter_candidates(candidates, recent_read))

    def _score_candidates_weighted(
        self,
        *,
        profile: MemberProfile,
        candidates: List[ArticleCandidate],
        use_similarity: bool,
        liked_articles: set,
        recent_read: set,
    ) -> List[tuple[FeedArticle, dict, float]]:
        items: List[tuple[FeedArticle, dict, float]] = []
        now = datetime.now(timezone.utc)

        for c in candidates:
            # 구성 요소 점수 계산 (0~1)
            sim_score = 0.0
            if use_similarity and c.embedding_vector and profile.user_vec:
                try:
                    cos = cosine_similarity(profile.user_vec, c.embedding_vector)
                    # [-1,1] → [0,1] 정규화
                    sim_score = max(0.0, min(1.0, (float(cos) + 1.0) / 2.0))
                except Exception:
                    sim_score = 0.0

            # 난이도 매칭 (level_score 0~100, difficulty 0~100 가정)
            user_level = float(profile.level_score or 0.0)
            article_level = float(c.difficulty or 50.0)
            level_score = 1.0 - abs(user_level - article_level) / 100.0
            level_score = max(0.0, min(1.0, level_score))

            # 신선도 점수: 날짜 없을 경우 0
            fresh = 0.0
            if isinstance(c.published_at, datetime):
                # timezone 처리: published_at이 naive면 UTC로 가정
                published_at = c.published_at
                if published_at.tzinfo is None:
                    published_at = published_at.replace(tzinfo=timezone.utc)
                
                # days 단위 감쇠, λ=0.05
                days = max(0.0, (now - published_at).total_seconds() / 86400.0)
                try:
                    fresh = float(exp(-0.05 * days))
                except Exception:
                    fresh = 0.0

            # 인기도 점수 (이미 0~1 범위로 저장된다고 가정)
            pop = float(c.popularity_score) if c.popularity_score is not None else 0.0

            # 최종 점수 가중치 합산
            if use_similarity:
                final_score = sim_score * 0.4 + level_score * 0.3 + fresh * 0.2 + pop * 0.1
            else:
                final_score = level_score * 0.5 + fresh * 0.3 + pop * 0.2

            preview = self._build_preview_content(getattr(c, "sentences", None))
            # 날짜만 반환하도록 publishedAt을 date로 변환
            article = FeedArticle(
                articleId=str(c.id),
                title=c.title,
                content=preview,
                category=c.category or "",
                publishedAt=(c.published_at.date() if isinstance(c.published_at, datetime) else c.published_at),
                url=c.url,
                urlToImage=c.url_to_image,
                exp=float(c.difficulty) if c.difficulty is not None else 1.0,
                articleLike=c.id in liked_articles,
                articleRead=c.id in recent_read,
            )

            breakdown = {
                "sim": sim_score if use_similarity else None,
                "level": level_score,
                "fresh": fresh,
                "pop": pop,
                "final": final_score,
            }

            items.append((article, breakdown, float(final_score)))

        # 1차: final_score 내림차순, 2차: published_at 최신순
        items.sort(key=lambda x: (x[2], x[0].published_at), reverse=True)
        return items

    def _paginate_and_build(
        self,
        scored_items: List[tuple[FeedArticle, dict, float]],
        page: int,
        size: int,
    ) -> tuple[List[FeedArticle], List[tuple[FeedArticle, dict, float]], PaginationInfo]:
        total_count = len(scored_items)
        total_pages = (total_count + size - 1) // size
        start_idx = (page - 1) * size
        end_idx = start_idx + size
        slice_items = scored_items[start_idx:end_idx]
        articles = [it[0] for it in slice_items]
        pagination = PaginationInfo(
            page=page,
            size=size,
            total_count=total_count,
            total_pages=total_pages,
            has_next=page < total_pages,
            has_prev=page > 1,
        )
        return articles, slice_items, pagination

    def _to_feed_response(self, articles: List[FeedArticle], pagination: PaginationInfo) -> FeedResponse:
        return FeedResponse(articles=articles, pagination=pagination)

    def _to_debug_response(
        self,
        slice_items: List[tuple[FeedArticle, dict, float]],
        pagination: PaginationInfo,
    ) -> DebugFeedResponse:
        debug_articles: List[DebugFeedArticle] = []
        for a, dbg, _ in slice_items:
            debug_articles.append(
                DebugFeedArticle(
                    articleId=a.article_id,
                    title=a.title,
                    content=a.content,
                    category=a.category,
                    publishedAt=a.published_at,
                    url=a.url,
                    urlToImage=a.url_to_image,
                    exp=a.exp,
                    articleLike=a.article_like,
                    articleRead=a.article_read,
                    breakdown={
                        "sim": dbg.get("sim"),
                        "level": dbg.get("level"),
                        "fresh": dbg.get("fresh"),
                        "pop": dbg.get("pop"),
                        "final": dbg.get("final"),
                    },
                )
            )
        return DebugFeedResponse(articles=debug_articles, pagination=pagination)

    async def recompute_popularity(self, days: int = 7) -> int:
        """인기도 배치(최근 N일)를 실행한다.
        1) 전체 초기화 (processed 문서): *_7d, popularity_score = 0
        2) 최근 N일 이벤트 집계 후 정규화 및 벌크 업데이트
        """
        start_ts = datetime.now(timezone.utc)
        logger.info(f"[인기도 배치] 시작 - 기준 기간: 최근 {days}일")
        now = start_ts
        reset_modified = await self.repository.reset_recent_popularity(now)
        logger.info(f"[인기도 배치] 초기화 완료 - 대상 문서 수: {reset_modified}")
        counts = await self.repository.aggregate_recent_event_counts(days=days)
        logger.info(f"[인기도 배치] 이벤트 집계 완료 - 기사 수: {len(counts)}")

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

        updated = await self.repository.bulk_update_article_popularity(updates)
        end_ts = datetime.now(timezone.utc)
        elapsed_ms = int((end_ts - start_ts).total_seconds() * 1000)
        logger.info(f"[인기도 배치] 업데이트 완료 - 업데이트 문서 수: {updated}, 소요 시간: {elapsed_ms}ms")
        return updated

