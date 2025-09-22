package ssafy.dokdokhae.word.domain.service.response;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;
import java.util.Map;

public record OpenAiWordInterpretResponse(
    String id,
    String object,
    long created,
    String model,
    List<Choice> choices,
    Usage usage,
    @JsonProperty("service_tier") String serviceTier,
    @JsonProperty("system_fingerprint") String systemFingerprint
) {

  public record Choice(
      int index,
      Message message,
      Object logprobs,
      @JsonProperty("finish_reason") String finishReason
  ) {

  }

  public record Message(
      String role,
      String content,
      String refusal,
      List<Object> annotations
  ) {

  }

  public record Usage(
      @JsonProperty("prompt_tokens") int promptTokens,
      @JsonProperty("completion_tokens") int completionTokens,
      @JsonProperty("total_tokens") int totalTokens,
      @JsonProperty("prompt_tokens_details") Map<String, Integer> promptTokensDetails,
      @JsonProperty("completion_tokens_details") Map<String, Integer> completionTokensDetails
  ) {

  }
}