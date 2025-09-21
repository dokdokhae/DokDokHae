from __future__ import annotations

from typing import List, Tuple, Optional, Dict, Any
from datetime import datetime
from math import isfinite

from app.recommend.schema import MemberProfile
from app.recommend.repository import RecommendRepository


async def get_or_create_member_profile(repo: RecommendRepository, member_id: int) -> MemberProfile:
    """
    사용자 프로필을 조회하고, 없으면 기본 프로필을 생성하여 반환
    """
    profile = await repo.get_member_profile(member_id)
    if not profile:
        profile = MemberProfile(member_id=member_id)
        await repo.create_member_profile(profile)
    return profile


async def update_or_create_member_profile(repo: RecommendRepository, member_id: int, updates: Dict[str, Any]) -> None:
    """
    사용자 프로필을 업데이트하고, 없으면 새로 생성
    """
    # 먼저 업데이트 시도
    result = await repo.update_member_profile(member_id, updates)
    if result.matched_count == 0:  # 업데이트된 문서가 없으면
        # 새로 생성
        profile = MemberProfile(member_id=member_id, **updates)
        await repo.create_member_profile(profile)


def update_user_vec(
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