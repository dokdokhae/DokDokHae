package ssafy.dokdokhae.article.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import ssafy.dokdokhae.article.domain.WordBookmark;
import ssafy.dokdokhae.article.domain.WordStatus;

public interface WordBookmarkRepository extends JpaRepository<WordBookmark, Long> {
	Optional<WordBookmark> findByMemberIdAndWord(Long memberId, String word);

	List<WordBookmark> findByMemberIdOrderByModifiedAt(Long memberId);

	List<WordBookmark> findAllByMemberIdAndStatusOrderByModifiedAt(Long memberId, WordStatus status);

	boolean existsByMemberIdAndWord(Long memberId, String word);
}

