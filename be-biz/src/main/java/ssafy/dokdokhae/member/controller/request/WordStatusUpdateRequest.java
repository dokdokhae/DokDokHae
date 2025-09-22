package ssafy.dokdokhae.member.controller.request;

import ssafy.dokdokhae.article.domain.WordStatus;

public record WordStatusUpdateRequest(
	String word,
	WordStatus wordStatus
) {
}
