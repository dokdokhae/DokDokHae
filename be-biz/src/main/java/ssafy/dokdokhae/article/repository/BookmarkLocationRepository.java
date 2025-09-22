package ssafy.dokdokhae.article.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import ssafy.dokdokhae.article.domain.BookmarkLocation;
import ssafy.dokdokhae.article.domain.WordBookmark;

public interface BookmarkLocationRepository extends JpaRepository<BookmarkLocation, Long> {
	boolean existsByWordBookmarkAndArticleIdAndSentenceId(WordBookmark wordBookmark, String articleId, Integer sentenceId);

	Optional<BookmarkLocation> findByWordBookmarkAndArticleIdAndSentenceId(WordBookmark wordBookmark, String articleId, Integer sentenceId);
}

