package ssafy.dokdokhae.member.controller.response;

import java.util.List;

import ssafy.dokdokhae.article.domain.WordStatus;
import ssafy.dokdokhae.word.domain.service.response.WordCacheResponse;

public record BookmarkWordGetResponse(
	String word,
	List<WordCacheResponse> definitions,
	WordStatus wordStatus,
	boolean wordLike,
	List<ExampleSentenceResponse> examples
) {

}
