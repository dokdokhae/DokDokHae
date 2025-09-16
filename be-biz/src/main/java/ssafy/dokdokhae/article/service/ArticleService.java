package ssafy.dokdokhae.article.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import lombok.RequiredArgsConstructor;
import ssafy.dokdokhae.article.controller.response.ArticleDetailGetResponse;
import ssafy.dokdokhae.article.domain.Article;
import ssafy.dokdokhae.article.repository.ArticleAdapter;
import ssafy.dokdokhae.article.repository.ArticleLikeAdapter;
import ssafy.dokdokhae.member.domain.Member;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ArticleService {
	private final ArticleLikeAdapter articleLikeAdapter;
	private final ArticleAdapter articleAdapter;

	public ArticleDetailGetResponse getArticleDetail(Member member, String articleId) {
		Article article = articleAdapter.findById(articleId);
		boolean isLike = articleLikeAdapter.existByMemberAndArticle(member, article);
		return ArticleDetailGetResponse.of(article, isLike);
	}
}
