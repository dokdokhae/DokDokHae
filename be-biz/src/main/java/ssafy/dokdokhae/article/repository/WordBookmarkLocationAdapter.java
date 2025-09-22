package ssafy.dokdokhae.article.repository;

import org.springframework.stereotype.Repository;

import lombok.RequiredArgsConstructor;
import ssafy.dokdokhae.article.domain.Article;
import ssafy.dokdokhae.article.domain.WordBookmark;

@Repository
@RequiredArgsConstructor
public class WordBookmarkLocationAdapter {
	private final BookmarkLocationRepository bookmarkLocationRepository;

	public boolean existsByWordBookmarkAndArticleAndSentenceId(WordBookmark wordBookmark, Article article, Integer sentenceId) {
		return bookmarkLocationRepository.existsByWordBookmarkAndArticleIdAndSentenceId(wordBookmark, article.getId(), sentenceId);
	}
}
