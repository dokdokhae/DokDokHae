package ssafy.dokdokhae.article.controller.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;

public record WordBookmarkDeleteRequest(
	@Schema(description = "북마크에서 삭제할 단어", example = "apple")
	@NotEmpty(message = "단어는 비어있을 수 없습니다.")
	String word
) {
}
