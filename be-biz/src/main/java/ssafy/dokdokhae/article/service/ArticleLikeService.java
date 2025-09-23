package ssafy.dokdokhae.article.service;

import java.time.Instant;

import org.springframework.stereotype.Service;

import lombok.RequiredArgsConstructor;
import ssafy.dokdokhae.article.domain.Article;
import ssafy.dokdokhae.article.repository.ArticleAdapter;
import ssafy.dokdokhae.article.repository.ArticleLikeAdapter;
import ssafy.dokdokhae.common.redis.UserEventPublisher;
import ssafy.dokdokhae.member.domain.Member;

@Service
@RequiredArgsConstructor
public class ArticleLikeService {
	private final ArticleAdapter articleAdapter;
	private final ArticleLikeAdapter articleLikeAdapter;
	private final UserEventPublisher userEventPublisher;

	public void likeArticle(Member member, String articleId) {
		Article article = articleAdapter.findById(articleId);
		articleLikeAdapter.likeArticle(member, article);
		userEventPublisher.publishUserEvent(member.getId(), articleId, "LIKE", Instant.now());
	}

	public void unlikeArticle(Member member, String articleId) {
		Article article = articleAdapter.findById(articleId);
		articleLikeAdapter.unlikeArticle(member, article);
		userEventPublisher.publishUserEvent(member.getId(), articleId, "UNLIKE", Instant.now());
	}
}
