package ssafy.dokdokhae.article.service;

import org.springframework.stereotype.Service;

import lombok.RequiredArgsConstructor;
import ssafy.dokdokhae.article.controller.request.WordBookmarkDeleteRequest;
import ssafy.dokdokhae.article.controller.request.WordBookmarkPostRequest;
import ssafy.dokdokhae.article.domain.Article;
import ssafy.dokdokhae.article.domain.WordBookmark;
import ssafy.dokdokhae.article.repository.ArticleAdapter;
import ssafy.dokdokhae.article.repository.WordBookmarkAdapter;
import ssafy.dokdokhae.article.repository.WordBookmarkLocationAdapter;
import ssafy.dokdokhae.member.domain.Member;

@Service
@RequiredArgsConstructor
public class WordBookmarkService {
	private final ArticleAdapter articleAdapter;
	private final WordBookmarkAdapter wordBookmarkAdapter;
	private final WordBookmarkLocationAdapter wordBookmarkLocationAdapter;

	public void bookmarkWord(Member member, String articleId, WordBookmarkPostRequest request) {
		Article article = articleAdapter.findById(articleId);
		article.validateSentenceExists(request.sentenceId());

		wordBookmarkAdapter.bookmarkWord(member, request.word(), article, request.sentenceId());
	}

	public void unbookmarkWord(Member member, WordBookmarkDeleteRequest request) {
		wordBookmarkAdapter.unbookmarkWord(member, request.word());
	}

	public boolean isBookmarkWord(Member member, String articleId, Integer sentenceId, String word) {
		Article article = articleAdapter.findById(articleId);
		article.validateSentenceExists(sentenceId);

		WordBookmark wordBookmark = wordBookmarkAdapter.findByMemberAndWord(member, word);
		return wordBookmarkLocationAdapter.existsByWordBookmarkAndArticleAndSentenceId(wordBookmark, article, sentenceId);
	}

	public void deleteBookmarkWordLocation(Member member, String articleId, Integer sentenceId, String word) {
		Article article = articleAdapter.findById(articleId);
		article.validateSentenceExists(sentenceId);
		wordBookmarkAdapter.deleteBookmarkWordLocation(member, word, article, sentenceId);
	}
}
