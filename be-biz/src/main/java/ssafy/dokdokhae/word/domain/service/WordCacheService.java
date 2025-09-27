package ssafy.dokdokhae.word.domain.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import org.springframework.data.redis.core.ListOperations;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import ssafy.dokdokhae.common.exception.BizErrorCode;
import ssafy.dokdokhae.common.exception.BizException;
import ssafy.dokdokhae.word.domain.service.response.WordCacheResponse;
import ssafy.dokdokhae.word.domain.service.response.WordResponse;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class WordCacheService {

  private final ObjectMapper objectMapper;
  private final RedisTemplate<String, Object> redisTemplate;
  private static final String WORD_CACHE_PREFIX = "word:";
  private static final String MEMBER_CACHE_PREFIX = "member:";

  @Transactional
  public void putIfAbsentInCache(Long memberId, String word, WordResponse content) {
    try {
      String redisKey = MEMBER_CACHE_PREFIX + memberId + WORD_CACHE_PREFIX + word;
      ListOperations<String, Object> listOps = redisTemplate.opsForList();
      String newEntry = objectMapper.writeValueAsString(content);
      List<Object> existingEntries = listOps.range(redisKey, 0, -1);

      if (existingEntries != null && existingEntries.contains(newEntry)) {
        return;
      }

      listOps.rightPush(redisKey, newEntry);
    } catch (JsonProcessingException e) {
      throw new BizException(BizErrorCode.CACHE_DESERIALIZATION_ERROR);
    }
  }

  @Transactional
  public void deleteWordCache(Long memberId, String word) {
    redisTemplate.delete(MEMBER_CACHE_PREFIX + memberId + WORD_CACHE_PREFIX + word);
  }

  public List<WordCacheResponse> getMeaningsAndPos(Long memberId, String word) {
    String redisKey = MEMBER_CACHE_PREFIX + memberId + WORD_CACHE_PREFIX + word;
    ListOperations<String, Object> listOps = redisTemplate.opsForList();

    List<Object> entries = listOps.range(redisKey, 0, -1);
    if (entries == null || entries.isEmpty()) {
      return Collections.emptyList();
    }

    Map<String, List<String>> groupedByPos = entries.stream()
        .map(entry -> {
          try {
            return objectMapper.readValue(entry.toString(), WordResponse.class);
          } catch (JsonProcessingException e) {
            throw new BizException(BizErrorCode.CACHE_DESERIALIZATION_ERROR);
          }
        })
        .collect(Collectors.groupingBy(
            WordResponse::pos,
            LinkedHashMap::new,
            Collectors.mapping(WordResponse::meaning, Collectors.toList())
        ));

    return groupedByPos.entrySet().stream()
        .map(entry -> new WordCacheResponse(entry.getKey(), entry.getValue()))
        .collect(Collectors.toList());
  }
}
