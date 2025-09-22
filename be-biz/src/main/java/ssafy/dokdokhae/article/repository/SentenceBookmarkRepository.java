package ssafy.dokdokhae.article.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import ssafy.dokdokhae.article.domain.SentenceBookmark;

public interface SentenceBookmarkRepository extends JpaRepository<SentenceBookmark, Long> {
	Optional<SentenceBookmark> findByMemberIdAndArticleIdAndSentenceId(Long memberId, String articleId, Integer sentenceId);

	List<SentenceBookmark> findAllByMemberIdAndArticleIdOrderByModifiedAt(Long memberId, String articleId);

	boolean existsByMemberIdAndArticleIdAndSentenceId(Long memberId, String articleId, Integer sentenceId);
}
