package ssafy.dokdokhae.word.controller.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;

public record WordInfoRequest(

	@Schema(description = "단어", example = "word")
	@NotNull(message = "단어는 비어있을 수 없습니다.")
    String word,

	@Schema(description = "관련 문장", example = "this word comes from this sentence")
	@NotEmpty(message = "문장은 비어있을 수 없습니다.")
    String sentence
) {
}
