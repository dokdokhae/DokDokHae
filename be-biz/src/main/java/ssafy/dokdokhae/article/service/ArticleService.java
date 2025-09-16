package ssafy.dokdokhae.article.service;

import java.util.Set;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import lombok.RequiredArgsConstructor;
import ssafy.dokdokhae.article.controller.response.ArticleDetailGetResponse;
import ssafy.dokdokhae.article.domain.Article;
import ssafy.dokdokhae.article.domain.SentenceBookmark;
import ssafy.dokdokhae.article.repository.ArticleAdapter;
import ssafy.dokdokhae.article.repository.ArticleLikeAdapter;
import ssafy.dokdokhae.article.repository.SentenceBookmarkAdapter;
import ssafy.dokdokhae.member.domain.Member;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ArticleService {
	private final ArticleLikeAdapter articleLikeAdapter;
	private final SentenceBookmarkAdapter sentenceBookmarkAdapter;
	private final ArticleAdapter articleAdapter;

	public ArticleDetailGetResponse getArticleDetail(Member member, String articleId) {
		Article article = articleAdapter.findById(articleId);
		boolean isArticleLike = articleLikeAdapter.existByMemberAndArticle(member, article);

		Set<Integer> likedSentenceIds = sentenceBookmarkAdapter.findAllBy(member, article).stream()
			.map(SentenceBookmark::getSentenceId)
			.collect(Collectors.toSet());

		return ArticleDetailGetResponse.of(article, isArticleLike, likedSentenceIds);
	}
}
