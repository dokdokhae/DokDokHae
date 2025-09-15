package ssafy.dokdokhae.common.docs;

import ssafy.dokdokhae.common.response.ApiSuccessResponse;
import ssafy.dokdokhae.member.domain.Member;

public interface ArticleRateControllerDocs {
	ApiSuccessResponse<Void> likeArticle(Member member, String articleId);
}
