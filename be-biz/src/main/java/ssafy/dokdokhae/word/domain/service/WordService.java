package ssafy.dokdokhae.word.domain.service;

import static org.springframework.http.HttpHeaders.*;
import static org.springframework.http.MediaType.*;

import java.io.IOException;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import com.fasterxml.jackson.databind.ObjectMapper;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import ssafy.dokdokhae.common.exception.BizErrorCode;
import ssafy.dokdokhae.common.exception.BizException;
import ssafy.dokdokhae.common.util.PromptUtil;
import ssafy.dokdokhae.word.controller.request.WordInfoRequest;
import ssafy.dokdokhae.word.domain.service.response.OpenAiWordInterpretResponse;
import ssafy.dokdokhae.word.domain.service.response.WordResponse;

@Slf4j
@Service
@RequiredArgsConstructor
public class WordService {

  @Value("${gms.key}")
  private String gmsKey;
  private final RestClient restClient;
  private final ObjectMapper objectMapper;
  private final WordCacheService wordCacheService;
  public static final String BEARER_PREFIX = "Bearer ";
  public static final String GMS_API_URI = "https://gms.ssafy.io/gmsapi/api.openai.com/v1/chat/completions";

  public WordResponse wordInterpret(WordInfoRequest request) throws IOException {

    String prompt = generatePrompt(request);
    String requestBody = getFormattedPrompt(prompt);

    try {
      OpenAiWordInterpretResponse openAiWordInterpretResponse = restClient.post()
          .uri(GMS_API_URI)
          .header(CONTENT_TYPE, APPLICATION_JSON_VALUE)
          .header(AUTHORIZATION, BEARER_PREFIX + gmsKey)
          .body(requestBody)
          .retrieve()
          .body(OpenAiWordInterpretResponse.class);

      String content = openAiWordInterpretResponse.choices().get(0).message().content();
      content = cleanJsonString(content);
      WordResponse response = objectMapper.readValue(content, WordResponse.class);
      wordCacheService.putIfAbsentInCache(request.word(), response);
      return response;
    } catch (Exception e) {
      throw new BizException(BizErrorCode.GMS_DESERIALIZATION_ERROR);
    }
  }

  private static String generatePrompt(WordInfoRequest request) throws IOException {
    String promptTemplate = PromptUtil.loadPrompt();
    return promptTemplate
        .replace("{sentence}", request.sentence() == null ? "" : request.sentence())
        .replace("{word}", request.word());
  }

  private String getFormattedPrompt(String prompt) throws IOException {
    Map<String, Object> body = Map.of(
        "model", "gpt-4o",
        "messages", List.of(
            Map.of("role", "developer",
                "content",
                "Always answer only in strict JSON format. Do not include any markdown, backticks, text or explanations outside the JSON."),
            Map.of("role", "user",
                "content", prompt)
        )
    );
    return objectMapper.writeValueAsString(body);
  }

  private String cleanJsonString(String rawResponse) {
    String trimmed = rawResponse.trim();

    if (trimmed.startsWith("```json")) {
      trimmed = trimmed.substring("```json".length());
    }
    else if (trimmed.startsWith("```")) {
      trimmed = trimmed.substring("```".length());
    }

    if (trimmed.endsWith("```")) {
      trimmed = trimmed.substring(0, trimmed.lastIndexOf("```"));
    }
    return trimmed.trim();
  }
}
