package ssafy.dokdokhae.article.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import ssafy.dokdokhae.article.domain.BookmarkLocation;
import ssafy.dokdokhae.article.domain.WordBookmark;

public interface BookmarkLocationRepository extends JpaRepository<BookmarkLocation, Long> {
	boolean existsByWordBookmarkAndArticleIdAndSentenceId(WordBookmark wordBookmark, String articleId, Integer sentenceId);
}

