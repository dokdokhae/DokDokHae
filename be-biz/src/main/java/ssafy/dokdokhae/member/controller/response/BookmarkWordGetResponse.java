package ssafy.dokdokhae.member.controller.response;

import java.util.List;

import ssafy.dokdokhae.article.domain.WordStatus;

public record BookmarkWordGetResponse(
	String word,
	String meaning,
	WordStatus wordStatus,
	boolean wordLike,
	List<ExampleSentenceResponse> examples
) {
}
