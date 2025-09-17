package ssafy.dokdokhae.common.redis;

import static org.assertj.core.api.Assertions.*;

import java.time.Instant;
import java.util.Map;
import java.util.LinkedHashMap;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.test.context.ContextConfiguration;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.context.junit.jupiter.SpringExtension;
import org.springframework.data.domain.Range;
import org.springframework.data.redis.connection.stream.MapRecord;
import org.springframework.data.redis.core.StringRedisTemplate;

@ExtendWith(SpringExtension.class)
@ContextConfiguration(classes = {
    ssafy.dokdokhae.common.config.RedisConfig.class,
    ssafy.dokdokhae.common.redis.UserEventPublisher.class
})
@TestPropertySource(properties = {
    "spring.data.redis.host=localhost",
    "spring.data.redis.port=6379"
})
class UserEventPublisherIntegrationTest {

    private static final String STREAM_KEY = "user-events";

    @Autowired
    private UserEventPublisher userEventPublisher;

    @Autowired
    private StringRedisTemplate stringRedisTemplate;

    @BeforeEach
    void setUp() {
        stringRedisTemplate.getConnectionFactory().getConnection().ping();
    }

    @Test
    void publishUserEvent_shouldPersistExpectedFields() throws Exception {
        Long memberId = 987L;
        String articleId = "art-xyz";
        String type = "LIKE";
        Instant now = Instant.now();

        userEventPublisher.publishUserEvent(memberId, articleId, type, now);

        Thread.sleep(100);

        Map<String, String> last = readLastRecord(STREAM_KEY);
        assertThat(last).isNotNull();
        assertThat(last.get("memberId")).isEqualTo(String.valueOf(memberId));
        assertThat(last.get("articleId")).isEqualTo(articleId);
        assertThat(last.get("type")).isEqualTo(type);
        assertThat(last.get("timestamp")).isNotBlank();
    }

    private Map<String, String> readLastRecord(String streamKey) {
        var records = stringRedisTemplate.opsForStream()
            .reverseRange(streamKey, Range.unbounded());
        if (records == null || records.isEmpty()) return null;
        MapRecord<String, Object, Object> rec = records.get(0);
        Map<String, String> result = new LinkedHashMap<>();
        rec.getValue().forEach((k, v) -> result.put(String.valueOf(k), String.valueOf(v)));
        return result;
    }
}


