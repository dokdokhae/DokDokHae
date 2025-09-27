package ssafy.dokdokhae.common.docs;

import java.util.Map;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import ssafy.dokdokhae.article.controller.request.AutosaveArticleRequest;
import ssafy.dokdokhae.article.controller.request.WordBookmarkPostRequest;
import ssafy.dokdokhae.article.controller.request.WordRequest;
import ssafy.dokdokhae.article.controller.response.ArticleDetailGetResponse;
import ssafy.dokdokhae.article.controller.response.ArticleEvaluationGetResponse;
import ssafy.dokdokhae.article.controller.response.ArticleGetResponse;
import ssafy.dokdokhae.common.response.ApiSuccessResponse;
import ssafy.dokdokhae.member.domain.Member;

@Tag(name = "Article API", description = "뉴스 기사 관련 API")
public interface ArticleControllerDocs {

	@Operation(summary = "뉴스 기사 좋아요", description = "사용자가 특정 뉴스 기사에 좋아요를 누릅니다.")
	ApiSuccessResponse<Void> likeArticle(Member member, String articleId);

	@Operation(summary = "뉴스 기사 좋아요 취소", description = "사용자가 눌렀던 좋아요를 취소합니다.")
	ApiSuccessResponse<Void> unlikeArticle(Member member, String articleId);

	@Operation(summary = "뉴스 기사 상세 조회", description = "뉴스 기사 상세 정보를 조회합니다.")
	ApiSuccessResponse<ArticleDetailGetResponse> getArticle(Member member, String articleId);

	@Operation(summary = "뉴스 기사 문장 즐겨찾기", description = "사용자가 특정 뉴스 기사의 문장을 즐겨찾기합니다.")
	ApiSuccessResponse<Void> bookmarkSentence(Member member, String articleId, Integer sentenceId);

	@Operation(summary = "뉴스 기사 문장 즐겨찾기 취소", description = "사용자가 눌렀던 문장 즐겨찾기를 취소합니다.")
	ApiSuccessResponse<Void> unbookmarkSentence(Member member, String articleId, Integer sentenceId);

	@Operation(summary = "단어 즐겨찾기", description = "사용자가 특정 단어에 좋아요를 누릅니다.")
	ApiSuccessResponse<Void> bookmarkWord(Member member, String articleId, WordBookmarkPostRequest request);

	@Operation(summary = "좋아요한 뉴스 기사 목록 조회", description = "현재 로그인한 사용자가 '좋아요'를 누른 모든 뉴스 기사 목록을 조회합니다.")
	ApiSuccessResponse<ArticleGetResponse> getLikeArticles(Member member);

	@Operation(summary = "읽은 뉴스 기사 목록 조회", description = "현재 로그인한 사용자가 읽은 뉴스 기사 목록을 조회합니다.")
	ApiSuccessResponse<ArticleGetResponse> getReadArticles(Member member);

	@Operation(summary = "읽은 뉴스 기사 상세 조회", description = "현재 로그인한 사용자가 읽은 뉴스 기사를 상세하게 조회합니다.")
	ApiSuccessResponse<ArticleEvaluationGetResponse> getArticleEvaluation(Member member, String articleId);

	@Operation(summary = "단어 즐겨찾기 여부 조회", description = "현재 로그인한 사용자의 단어 즐겨찾기 여부를 조회합니다.")
	ApiSuccessResponse<Map<String, Boolean>> isBookmarkWord(Member member, String articleId, Integer sentenceId, String word);

	@Operation(summary = "기사 내 즐겨찾기한 단어에 해당하는 문장 삭제", description = "현재 로그인한 사용자의 기사 내 즐겨찾기한 단어에 해당하는 문장을 삭제합니다.")
	ApiSuccessResponse<Map<String, Boolean>> deleteBookmarkWord(Member member, String articleId, Integer sentenceId, WordRequest request);

	@Operation(summary = "기사 검색", description = "키워드를 기반으로 기사를 검색합니다.")
	ApiSuccessResponse<ArticleGetResponse> searchArticles(Member member, String keyword);

	@Operation(summary = "기사 임시저장", description = "기사를 임시저장 합니다.")
	ApiSuccessResponse<Void> autosaveArticles(Member member, String articleId, AutosaveArticleRequest request);

	@Operation(summary = "임시저장 뉴스 기사 목록 조회", description = "현재 로그인한 사용자가 임시저장한 뉴스 기사 목록을 조회합니다.")
	ApiSuccessResponse<ArticleGetResponse> getAutosaveArticles(Member member);
}
