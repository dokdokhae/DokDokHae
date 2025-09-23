package ssafy.dokdokhae.common.redis;

import java.time.Instant;
import java.time.ZoneOffset;
import java.time.format.DateTimeFormatter;
import java.util.Map;

import org.springframework.data.redis.connection.stream.MapRecord;
import org.springframework.data.redis.connection.stream.RecordId;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Component;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@Component
@RequiredArgsConstructor
public class UserEventPublisher {

    private static final String STREAM_KEY = "user_event";
    private static final DateTimeFormatter ISO = DateTimeFormatter.ISO_OFFSET_DATE_TIME;

    private final StringRedisTemplate stringRedisTemplate;

    public void publishUserEvent(Long memberId, String articleId, String type, Instant timestamp) {
        try {
            MapRecord<String, String, String> record = MapRecord.create(
                STREAM_KEY,
                Map.of(
                    "member_id", String.valueOf(memberId),
                    "article_id", articleId,
                    "event_type", type,
                    "timestamp", ISO.format(timestamp.atOffset(ZoneOffset.UTC))
                )
            );
            log.info("publishUserEvent: {}", record);
            RecordId id = stringRedisTemplate.opsForStream().add(record);
            log.debug("[UserEventPublisher] xadd stream={}, id={}", STREAM_KEY, id);
        } catch (Exception e) {
            log.warn("[UserEventPublisher] failed to publish event: {}", e.getMessage());
        }
    }
}


