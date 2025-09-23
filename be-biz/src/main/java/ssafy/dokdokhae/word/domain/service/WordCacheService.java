package ssafy.dokdokhae.word.domain.service;

import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;

import org.springframework.data.redis.core.ListOperations;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;

import lombok.RequiredArgsConstructor;
import ssafy.dokdokhae.common.exception.BizErrorCode;
import ssafy.dokdokhae.common.exception.BizException;
import ssafy.dokdokhae.word.domain.service.response.WordCacheResponse;
import ssafy.dokdokhae.word.domain.service.response.WordResponse;

@Service
@RequiredArgsConstructor
public class WordCacheService {
  private final ObjectMapper objectMapper;
  private final RedisTemplate<String, Object> redisTemplate;
  private static final String WORD_CACHE_PREFIX = "word:";

  public void putIfAbsentInCache(String word, WordResponse content) throws JsonProcessingException {

    String redisKey = WORD_CACHE_PREFIX + word;
    ListOperations<String, Object> listOps = redisTemplate.opsForList();
    String newEntry = objectMapper.writeValueAsString(content);
    List<Object> existingEntries = listOps.range(redisKey, 0, -1);

    if (existingEntries != null && existingEntries.contains(newEntry)) {
      return;
    }

    listOps.rightPush(redisKey, newEntry);
  }

  public WordCacheResponse getMeaningsAndPos(String word) {
    String redisKey = WORD_CACHE_PREFIX + word;
    ListOperations<String, Object> listOps = redisTemplate.opsForList();

    List<Object> entries = listOps.range(redisKey, 0, -1);
    if (entries == null || entries.isEmpty()) {
      return new WordCacheResponse(List.of(), List.of());
    }

    List<String> meanings = new ArrayList<>();
    Set<String> posSet = new LinkedHashSet<>();

    for (Object entry : entries) {
      try {
        WordResponse response = objectMapper.readValue(entry.toString(), WordResponse.class);
        meanings.add(response.meaning());
        posSet.add(response.pos());
      } catch (Exception e) {
        throw new BizException(BizErrorCode.CACHE_DESERIALIZATION_ERROR);
      }
    }

    return new WordCacheResponse(meanings, new ArrayList<>(posSet));
  }
}
