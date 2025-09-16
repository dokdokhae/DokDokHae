package ssafy.dokdokhae.article.service;

import org.springframework.stereotype.Service;

import lombok.RequiredArgsConstructor;
import ssafy.dokdokhae.article.domain.Article;
import ssafy.dokdokhae.article.repository.ArticleAdapter;
import ssafy.dokdokhae.article.repository.SentenceBookmarkAdapter;
import ssafy.dokdokhae.member.domain.Member;

@Service
@RequiredArgsConstructor
public class SentenceBookmarkService {
	private final ArticleAdapter articleAdapter;
	private final SentenceBookmarkAdapter sentenceBookmarkAdapter;

	public void bookmarkSentence(Member member, String articleId, Integer sentenceId) {
		Article article = articleAdapter.findById(articleId);
		article.validateSentenceExists(sentenceId);

		sentenceBookmarkAdapter.bookmarkSentence(member, article, sentenceId);
	}

	public void unbookmarkSentence(Member member, String articleId, Integer sentenceId) {
		Article article = articleAdapter.findById(articleId);
		article.validateSentenceExists(sentenceId);

		sentenceBookmarkAdapter.unbookmarkSentence(member, article, sentenceId);
	}
}
