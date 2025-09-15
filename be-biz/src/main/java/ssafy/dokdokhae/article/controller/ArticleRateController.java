package ssafy.dokdokhae.article.controller;

import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import lombok.RequiredArgsConstructor;
import ssafy.dokdokhae.article.repository.ArticleRepository;
import ssafy.dokdokhae.article.service.ArticleLikeService;
import ssafy.dokdokhae.common.docs.ArticleRateControllerDocs;
import ssafy.dokdokhae.common.response.ApiSuccessResponse;
import ssafy.dokdokhae.common.security.annotation.AuthMember;
import ssafy.dokdokhae.member.domain.Member;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/biz/articles")
public class ArticleRateController implements ArticleRateControllerDocs {
	private final ArticleLikeService articleLikeService;
	private final ArticleRepository articleRepository;

	@PostMapping("/{articleId}/like")
	public ApiSuccessResponse<Void> likeArticle(@AuthMember Member member, @PathVariable(name = "articleId") String articleId) {
		articleLikeService.likeArticle(member, articleId);
		return ApiSuccessResponse.of();
	}
}
