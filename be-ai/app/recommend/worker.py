import asyncio
from datetime import datetime
from typing import Any, Dict

from bson import ObjectId
from app.db.redis import redis_client, EVENT_STREAM_KEY, EVENT_GROUP, EVENT_CONSUMER, ensure_stream_group
from app.db.mongo import get_mongo
from app.recommend.repository import RecommendRepository
from app.recommend.service import (
    get_or_create_member_profile,
    update_or_create_member_profile,
    update_user_vec,
    update_user_level_score,
)
from app.recommend.schema import Event
from app.core.logging import logger


EVENT_WEIGHTS: Dict[str, float] = {
    "OPEN": 0.5,
    "READ_COMPLETE": 1.0,
    "LIKE": 2.0,
    "UNLIKE": -0.5,
    "GRADE": 1.5,
}


async def _ack(stream_id: str):
    try:
        await redis_client.xack(EVENT_STREAM_KEY, EVENT_GROUP, stream_id)
    except Exception as e:
        logger.error(f"스트림 메시지 ACK 실패 {stream_id}: {e}")


async def process_message(repo: RecommendRepository, stream_id: str, data: Dict[str, Any]):
    try:
        logger.info(f"메시지 처리 시작 - stream_id: {stream_id}, data: {data}")
        
        member_id = int(data.get("member_id"))
        article_id_str = data.get("article_id")
        article_id = ObjectId(article_id_str) if article_id_str and article_id_str.strip() else None
        event_type = data.get("event_type")
        timestamp = datetime.fromisoformat(data.get("timestamp"))

        logger.info(f"파싱된 데이터 - member_id: {member_id}, article_id: {article_id}, event_type: {event_type}")

        event = Event(
            member_id=member_id,
            article_id=article_id,
            event_type=event_type,
            timestamp=timestamp,
        )
        # 1) 이벤트 저장
        logger.info("이벤트 저장 시작")
        await repo.insert_event(event)
        logger.info("이벤트 저장 완료")

        # article_id가 없으면 기사 관련 처리 불가능하므로 종료
        if not article_id:
            logger.info("article_id가 없어서 사용자 벡터 업데이트 건너뜀")
            return

        # 2) 사용자 벡터 업데이트
        logger.info(f"사용자 벡터 업데이트 시작 - article_id: {article_id}")
        
        # 기사 임베딩 조회
        article_vec = await repo.find_article_vector(article_id)
        if not article_vec:
            logger.warning(f"기사 벡터를 찾을 수 없음 - article_id: {article_id}")
            return
        
        logger.info(f"기사 벡터 조회 성공 - article_id: {article_id}")
        
        # 사용자 프로필 조회 (없으면 생성)
        logger.info(f"사용자 프로필 조회/생성 - member_id: {member_id}")
        profile = await get_or_create_member_profile(repo, member_id)
        logger.info(f"사용자 프로필 조회 완료 - read_count: {profile.read_count}")
        
        # 이벤트 가중치 조회
        weight = EVENT_WEIGHTS.get(event_type, 0.0)
        logger.info(f"이벤트 가중치: {event_type} = {weight}")
        
        # 사용자 벡터 업데이트
        logger.info("사용자 벡터 계산 시작")
        new_vec, new_count = update_user_vec(
            profile.user_vec, 
            profile.read_count, 
            article_vec, weight
        )
        logger.info(f"사용자 벡터 계산 완료 - read_count: {profile.read_count} -> {new_count}")

        # 변경된 사용자 벡터 반영
        updates = {
            "user_vec": new_vec,
            "read_count": new_count,
        }
        logger.info("사용자 프로필 업데이트 시작")
        await update_or_create_member_profile(repo, member_id, updates)
        logger.info("사용자 프로필 업데이트 완료")

        # 3) GRADE 이벤트 레벨 점수 업데이트
        if event_type == "GRADE":
            # 해당 기사의 평가 점수 조회
            evaluate_record = await repo.find_article_evaluate(member_id, article_id)
            if evaluate_record:
                # 레벨 점수 업데이트
                new_score, new_count = update_user_level_score(
                    profile.level_score, profile.level_count, evaluate_record.score
                )
                level_updates = {
                    "level_score": new_score,
                    "level_count": new_count,
                }
                await update_or_create_member_profile(repo, member_id, level_updates)

        # 모든 처리가 성공하면 ACK
        logger.info(f"메시지 처리 완료 - stream_id: {stream_id}")
        await _ack(stream_id)
        
    except Exception as e:
        logger.exception(f"메시지 처리 중 오류 발생 (stream_id: {stream_id}): {e}")
        # 실패 시에도 ACK (메시지 유실 방지)
        await _ack(stream_id)


async def run_consumer_forever(poll_interval_sec: float = 1.0):
    logger.info("Redis Streams Consumer 시작")
    # Stream Group 생성/확인
    await ensure_stream_group()
    
    # MongoDB 연결 및 Repository 초기화
    mongo = await get_mongo()
    repo = RecommendRepository(mongo)
    logger.info("Consumer 초기화 완료 - 메시지 대기 중...")

    # 무한 루프로 메시지 처리
    while True:
        try:
            # Redis Streams에서 메시지 읽기
            messages = await redis_client.xreadgroup(
                groupname=EVENT_GROUP,
                consumername=EVENT_CONSUMER,
                streams={EVENT_STREAM_KEY: ">"},
                count=50,
                block=int(poll_interval_sec * 1000),
            )

            # 메시지가 없으면 대기
            if not messages:
                await asyncio.sleep(poll_interval_sec)
                continue

            logger.info(f"새로운 메시지 수신: {len(messages)}개 스트림")
            # 받은 메시지들 순차 처리
            for stream_key, entries in messages:
                logger.info(f"스트림 {stream_key}에서 {len(entries)}개 메시지 처리 시작")
                for stream_id, data in entries:
                    await process_message(repo, stream_id, data)

        except Exception as e:
            # 에러 발생 시 로그 기록 후 재시도
            logger.exception("컨슈머 처리 중 오류 발생")
            await asyncio.sleep(2.0)