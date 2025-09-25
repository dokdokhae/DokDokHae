package ssafy.dokdokhae.article.controller.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;

public record WordBookmarkPostRequest(
	@Schema(description = "단어가 포함된 문장의 ID", example = "1")
	@NotNull(message = "문장 ID는 필수입니다.")
	Integer sentenceId,

	@Schema(description = "북마크에 추가할 단어", example = "apple")
	@NotEmpty(message = "단어는 비어있을 수 없습니다.")
	String word,

	@Schema(description = "북마크에 추가할 단어의 뜻", example = "사과")
	@NotEmpty(message = "뜻은 비어있을 수 없습니다.")
	String meaning,

	@Schema(description = "북마크에 추가할 단어의 품사", example = "명사")
	@NotEmpty(message = "품사는 비어있을 수 없습니다.")
	String pos
) {
}
