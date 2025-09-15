package ssafy.dokdokhae.article.service;

import org.springframework.stereotype.Service;

import lombok.RequiredArgsConstructor;
import ssafy.dokdokhae.article.domain.Article;
import ssafy.dokdokhae.article.repository.ArticleAdapter;
import ssafy.dokdokhae.article.repository.ArticleLikeAdapter;
import ssafy.dokdokhae.member.domain.Member;

@Service
@RequiredArgsConstructor
public class ArticleLikeService {
	private final ArticleAdapter articleAdapter;
	private final ArticleLikeAdapter articleLikeAdapter;

	public void likeArticle(Member member, String articleId) {
		Article article = articleAdapter.findById(articleId);
		articleLikeAdapter.likeArticle(member, article);
	}

	public void unlikeArticle(Member member, String articleId) {
		Article article = articleAdapter.findById(articleId);
		articleLikeAdapter.unlikeArticle(member, article);
	}
}
