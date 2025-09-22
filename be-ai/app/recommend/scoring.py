from __future__ import annotations

from typing import Iterable, Optional, Dict, Tuple
from math import sqrt, exp, log, isfinite
from datetime import datetime, timezone, timedelta


# -----------------------------
# 유틸: 안전한 클램프
# -----------------------------
def _clamp(x: float, lo: float = 0.0, hi: float = 1.0) -> float:
    """
    값을 지정된 범위로 클램프. NaN/inf 방지.
    """
    if x != x or not isfinite(x):  # NaN/inf 방지
        return lo
    if x < lo:
        return lo
    if x > hi:
        return hi
    return x


# -----------------------------
# 1) 코사인 유사도
# -----------------------------
def cosine_similarity(a: Iterable[float], b: Iterable[float]) -> float:
    """
    두 벡터의 코사인 유사도. 둘 중 하나가 영벡터면 0 반환.
    numpy 없이 순수 파이썬으로 계산 (의존성 최소화).
    
    Args:
        a: 첫 번째 벡터 (list[float] 또는 numpy 1D)
        b: 두 번째 벡터 (list[float] 또는 numpy 1D)
    
    Returns:
        float: 코사인 유사도 (-1~1, 보통 0~1)
    """
    # 리스트로 고정 (반복자를 두 번 순회할 수 있게)
    va = list(a) if not isinstance(a, list) else a
    vb = list(b) if not isinstance(b, list) else b

    length = min(len(va), len(vb))
    if length == 0:
        return 0.0

    dot = 0.0
    na = 0.0
    nb = 0.0
    for i in range(length):
        x = float(va[i])
        y = float(vb[i])
        dot += x * y
        na += x * x
        nb += y * y

    if na <= 0.0 or nb <= 0.0:
        return 0.0

    denom = sqrt(na) * sqrt(nb)
    if denom <= 0.0:
        return 0.0

    return _clamp(dot / denom, -1.0, 1.0)  # 필요 시 -1~1 범위, 보통 임베딩은 양수 근처


# -----------------------------
# 2) 난이도/레벨 매칭 점수
# -----------------------------
def level_match_score(
    user_level: float,
    article_difficulty: float,
    *,
    scale: float = 100.0,
    margin: float = 0.0,
) -> float:
    """
    사용자 실력(0~100)과 기사 난이도(0~100)의 차이를 0~1로 매핑.
    기본식: 1 - |u - a| / scale  (0 이하/1 이상은 클램프)
    margin > 0 이면, 작은 차이는 덜 깎이도록 보정.
    
    Args:
        user_level: 사용자 실력 레벨 (0~100)
        article_difficulty: 기사 난이도 (0~100)
        scale: 정규화 스케일 (기본 100)
        margin: 허용 오차 (작은 차이에 대한 페널티 완화)
    
    Returns:
        float: 레벨 매칭 점수 (0~1)
    """
    u = max(0.0, min(100.0, float(user_level)))
    d = max(0.0, min(100.0, float(article_difficulty)))

    diff = abs(u - d)

    # margin만큼은 '무시 가능한 오차'로 보고 페널티를 일부 상쇄
    # ex) margin=5 → 0~5 차이는 거의 동일하게 취급
    adj = max(0.0, diff - max(0.0, margin))

    score = 1.0 - (adj / max(1e-9, scale))  # scale=100이면 100 차이 = 0점
    return _clamp(score, 0.0, 1.0)


# -----------------------------
# 3) 신선도 점수 (지수 감쇠)
# -----------------------------
def freshness_score(
    published_at: datetime,
    *,
    now: Optional[datetime] = None,
    half_life_days: float = 14.0,
) -> float:
    """
    게시일로부터 경과일수에 따라 지수적으로 감소하는 신선도 점수.
    half_life_days: 절반으로 떨어지는 기간(일). 작을수록 급격히 감소.
    미래 게시물은 1.0로 처리.
    
    Args:
        published_at: 게시일
        now: 현재 시각 (None이면 현재 UTC 시각 사용)
        half_life_days: 반감기 (일 단위)
    
    Returns:
        float: 신선도 점수 (0~1)
    """
    if now is None:
        now = datetime.now(timezone.utc)

    # naive datetime이면 UTC로 가정
    if published_at.tzinfo is None:
        published_at = published_at.replace(tzinfo=timezone.utc)

    delta = now - published_at
    days = delta.total_seconds() / 86400.0

    if days <= 0:
        return 1.0

    # exp(-ln(2)*t/T_half)
    score = exp(-log(2.0) * (days / max(1e-9, half_life_days)))
    return _clamp(score, 0.0, 1.0)


# -----------------------------
# 4) 인기도 정규화 점수
# -----------------------------
def normalize_popularity(
    view_7d: int,
    like_7d: int,
    grade_7d: int,
    *,
    caps: Tuple[int, int, int] = (1000, 300, 100),
    weights: Tuple[float, float, float] = (0.5, 0.3, 0.2),
) -> float:
    """
    7일간 조회/좋아요/채점 지표를 cap으로 나눠 0~1로 정규화한 뒤 가중합.
    caps는 상한선(포화점), weights는 중요도. 내부에서 합이 1이 되게 재정규화.
    
    Args:
        view_7d: 7일간 조회수
        like_7d: 7일간 좋아요 수
        grade_7d: 7일간 채점 수
        caps: 각 지표의 상한선 (조회, 좋아요, 채점)
        weights: 각 지표의 가중치 (조회, 좋아요, 채점)
    
    Returns:
        float: 정규화된 인기도 점수 (0~1)
    """
    cv, cl, cg = caps
    wv, wl, wg = weights
    total_w = max(1e-9, wv + wl + wg)
    wv, wl, wg = wv / total_w, wl / total_w, wg / total_w

    v = _clamp((view_7d or 0) / max(1, cv))
    l = _clamp((like_7d or 0) / max(1, cl))
    g = _clamp((grade_7d or 0) / max(1, cg))

    return _clamp(wv * v + wl * l + wg * g, 0.0, 1.0)


# -----------------------------
# 5) 가중합 최종 점수
# -----------------------------
def final_score(components: Dict[str, Optional[float]], weights: Dict[str, float]) -> float:
    """
    구성요소들을 가중합으로 최종 점수 계산.
    None이거나 NaN/inf 컴포넌트는 제외하고 남은 가중치로 자동 재정규화.
    
    Args:
        components: 점수 구성요소 {"sim": 0.82, "level": 0.73, "fresh": 0.91, "pop": 0.66}
        weights: 각 구성요소의 가중치 {"sim": 0.4, "level": 0.3, "fresh": 0.2, "pop": 0.1}
    
    Returns:
        float: 최종 점수 (0~1)
    """
    usable: Dict[str, float] = {}
    for k, v in components.items():
        if v is None:
            continue
        if not isfinite(float(v)):
            continue
        usable[k] = _clamp(float(v), 0.0, 1.0)

    if not usable:
        return 0.0

    # 사용 가능한 키들의 가중치를 모아 재정규화
    total_w = 0.0
    sel_w: Dict[str, float] = {}
    for k, v in usable.items():
        w = float(weights.get(k, 0.0))
        if w > 0 and isfinite(w):
            sel_w[k] = w
            total_w += w

    if total_w <= 0:
        # 가중치가 전부 0이면 단순 평균
        return sum(usable.values()) / len(usable)

    # 재정규화 후 가중합
    score = 0.0
    for k, v in usable.items():
        if k in sel_w:
            score += v * (sel_w[k] / total_w)

    return _clamp(score, 0.0, 1.0)


# -----------------------------
# 편의: 기사 하나 점수 계산 (cold/warm 자동)
# -----------------------------
DEFAULT_WEIGHTS = {
    # warm: user_vec이 있을 때  (sim을 포함)
    "warm": {"sim": 0.4, "level": 0.3, "fresh": 0.2, "pop": 0.1},
    # cold: user_vec 없음      (sim 제외 → 나머지를 자동 재정규화)
    "cold": {"level": 0.5, "fresh": 0.3, "pop": 0.2},
}


def compute_article_score(
    *,
    user_vec: Optional[Iterable[float]],
    article_vec: Iterable[float],
    user_level: float,
    article_difficulty: float,
    published_at: datetime,
    popularity_inputs: Tuple[int, int, int],  # (view_7d, like_7d, grade_7d)
    weight_profiles: Dict[str, Dict[str, float]] = DEFAULT_WEIGHTS,
    half_life_days: float = 14.0,
    level_margin: float = 0.0,
) -> Tuple[float, Dict[str, float]]:
    """
    한 기사에 대한 최종 점수와 브레이크다운을 계산해서 반환한다.
    - user_vec이 없거나 영벡터면 'cold' 가중치 프로파일 사용.
    - 각 컴포넌트는 0~1 범위.
    
    Args:
        user_vec: 사용자 임베딩 벡터 (None이면 cold start)
        article_vec: 기사 임베딩 벡터
        user_level: 사용자 실력 레벨 (0~100)
        article_difficulty: 기사 난이도 (0~100)
        published_at: 게시일
        popularity_inputs: 인기도 지표 (조회수, 좋아요, 채점수)
        weight_profiles: warm/cold 가중치 프로파일
        half_life_days: 신선도 반감기 (일)
        level_margin: 레벨 매칭 허용 오차
    
    Returns:
        Tuple[float, Dict[str, float]]: (최종점수, 브레이크다운)
    """
    # 유사도 사용 가능 여부 판단
    sim: Optional[float] = None
    if user_vec:
        sim = cosine_similarity(user_vec, article_vec)
        # 영벡터로 인해 0이 나올 수 있음 → 그대로 사용(0도 정보임)

    lvl = level_match_score(user_level, article_difficulty, margin=level_margin)
    fresh = freshness_score(published_at, half_life_days=half_life_days)
    pop = normalize_popularity(*popularity_inputs)

    components = {"sim": sim, "level": lvl, "fresh": fresh, "pop": pop}
    profile = weight_profiles["warm"] if sim is not None else weight_profiles["cold"]

    total = final_score(components, profile)
    return total, {**components, "final": total}
