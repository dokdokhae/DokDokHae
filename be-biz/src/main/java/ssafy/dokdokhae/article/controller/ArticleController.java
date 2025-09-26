package ssafy.dokdokhae.article.controller;

import java.util.Map;

import org.bson.types.ObjectId;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import ssafy.dokdokhae.article.controller.request.AutosaveArticleRequest;
import ssafy.dokdokhae.article.controller.request.WordBookmarkPostRequest;
import ssafy.dokdokhae.article.controller.request.WordRequest;
import ssafy.dokdokhae.article.controller.response.ArticleDetailGetResponse;
import ssafy.dokdokhae.article.controller.response.ArticleEvaluationGetResponse;
import ssafy.dokdokhae.article.controller.response.ArticleGetResponse;
import ssafy.dokdokhae.article.service.ArticleLikeService;
import ssafy.dokdokhae.article.service.ArticleService;
import ssafy.dokdokhae.article.service.SentenceBookmarkService;
import ssafy.dokdokhae.article.service.WordBookmarkService;
import ssafy.dokdokhae.common.docs.ArticleControllerDocs;
import ssafy.dokdokhae.common.exception.BizErrorCode;
import ssafy.dokdokhae.common.exception.BizException;
import ssafy.dokdokhae.common.response.ApiSuccessResponse;
import ssafy.dokdokhae.common.security.annotation.AuthMember;
import ssafy.dokdokhae.member.domain.Member;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/biz/v1/articles")
public class ArticleController implements ArticleControllerDocs {
	private final ArticleLikeService articleLikeService;
	private final ArticleService articleService;
	private final SentenceBookmarkService sentenceBookmarkService;
	private final WordBookmarkService wordBookmarkService;

	@PostMapping("/{articleId}/like")
	public ApiSuccessResponse<Void> likeArticle(@AuthMember Member member, @PathVariable(name = "articleId") String articleId) {
		validateArticleId(articleId);
		articleLikeService.likeArticle(member, articleId);
		return ApiSuccessResponse.of();
	}

	@DeleteMapping("/{articleId}/like")
	public ApiSuccessResponse<Void> unlikeArticle(@AuthMember Member member, @PathVariable(name = "articleId") String articleId) {
		validateArticleId(articleId);
		articleLikeService.unlikeArticle(member, articleId);
		return ApiSuccessResponse.of();
	}

	@GetMapping("/{articleId}")
	public ApiSuccessResponse<ArticleDetailGetResponse> getArticle(@AuthMember Member member, @PathVariable(name = "articleId") String articleId) {
		validateArticleId(articleId);
		return ApiSuccessResponse.of(articleService.getArticleDetail(member, articleId));
	}

	@PostMapping("/{articleId}/sentences/{sentenceId}")
	public ApiSuccessResponse<Void> bookmarkSentence(@AuthMember Member member, @PathVariable(name = "articleId") String articleId, @PathVariable(name = "sentenceId") Integer sentenceId) {
		validateArticleId(articleId);
		sentenceBookmarkService.bookmarkSentence(member, articleId, sentenceId);
		return ApiSuccessResponse.of();
	}

	@DeleteMapping("/{articleId}/sentences/{sentenceId}")
	public ApiSuccessResponse<Void> unbookmarkSentence(@AuthMember Member member, @PathVariable(name = "articleId") String articleId, @PathVariable(name = "sentenceId") Integer sentenceId) {
		validateArticleId(articleId);
		sentenceBookmarkService.unbookmarkSentence(member, articleId, sentenceId);
		return ApiSuccessResponse.of();
	}

	@PostMapping("/{articleId}/word")
	public ApiSuccessResponse<Void> bookmarkWord(@AuthMember Member member, @PathVariable(name = "articleId") String articleId, @Valid @RequestBody WordBookmarkPostRequest request) {
		validateArticleId(articleId);
		wordBookmarkService.bookmarkWord(member, articleId, request);
		return ApiSuccessResponse.of();
	}

	@GetMapping("/likes")
	public ApiSuccessResponse<ArticleGetResponse> getLikeArticles(@AuthMember Member member){
		return ApiSuccessResponse.of(new ArticleGetResponse(articleService.getLikeArticles(member)));
	}

	@GetMapping("/reads")
	public ApiSuccessResponse<ArticleGetResponse> getReadArticles(@AuthMember Member member){
		return ApiSuccessResponse.of(new ArticleGetResponse(articleService.getReadArticles(member)));
	}

	@GetMapping("/{articleId}/report")
	public ApiSuccessResponse<ArticleEvaluationGetResponse> getArticleEvaluation(@AuthMember Member member, @PathVariable(name = "articleId") String articleId){
		validateArticleId(articleId);
		return ApiSuccessResponse.of(articleService.getArticleEvaluation(member, articleId));
	}

	@GetMapping("/{articleId}/sentences/{sentenceId}/bookmark")
	public ApiSuccessResponse<Map<String, Boolean>> isBookmarkWord(
		@AuthMember Member member,
		@PathVariable(name = "articleId") String articleId,
		@PathVariable(name = "sentenceId") Integer sentenceId,
		@RequestParam(name = "word") String word
	) {
		validateArticleId(articleId);
		return ApiSuccessResponse.of(Map.of("bookmark", wordBookmarkService.isBookmarkWord(member, articleId, sentenceId, word)));
	}

	@DeleteMapping("/{articleId}/sentences/{sentenceId}/bookmark")
	public ApiSuccessResponse<Map<String, Boolean>> deleteBookmarkWord(
		@AuthMember Member member,
		@PathVariable(name = "articleId") String articleId,
		@PathVariable(name = "sentenceId") Integer sentenceId,
		@RequestBody WordRequest request
	) {
		validateArticleId(articleId);
		wordBookmarkService.deleteBookmarkWordLocation(member, articleId, sentenceId, request.word());
		return ApiSuccessResponse.of();
	}

	@GetMapping("/search")
	public ApiSuccessResponse<ArticleGetResponse> searchArticles(@AuthMember Member member, @RequestParam(name = "keyword") String keyword) {
		return ApiSuccessResponse.of(new ArticleGetResponse(articleService.searchArticles(member, keyword)));
	}

	private void validateArticleId(String articleId) {
		if (!ObjectId.isValid(articleId)) {
			throw new BizException(BizErrorCode.INVALID_PARAMETER);
		}
	}

	@PutMapping("/{articleId}/autosave")
	public ApiSuccessResponse<Void> autosaveArticles(
		@AuthMember Member member,
		@PathVariable(name = "articleId") String articleId,
		@RequestBody AutosaveArticleRequest request
	) {
		articleService.autosaveArticle(member, articleId, request);
		return ApiSuccessResponse.of();
	}

	@GetMapping("/autosaves")
	public ApiSuccessResponse<ArticleGetResponse> getAutosaveArticles(@AuthMember Member member) {
		return ApiSuccessResponse.of(new ArticleGetResponse(articleService.getAutosaveArticles(member)));
	}
}
