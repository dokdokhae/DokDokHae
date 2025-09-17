package ssafy.dokdokhae.article.controller.request;

import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;

public record WordBookmarkPostRequest(
	@NotNull(message = "문장 ID는 필수입니다.")
	Integer sentenceId,

	@NotEmpty(message = "단어는 비어있을 수 없습니다.")
	String word
) {
}
