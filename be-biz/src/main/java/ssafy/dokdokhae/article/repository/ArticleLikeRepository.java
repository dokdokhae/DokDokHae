package ssafy.dokdokhae.article.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import ssafy.dokdokhae.article.domain.ArticleLike;

public interface ArticleLikeRepository extends JpaRepository<ArticleLike, Long> {
	Optional<ArticleLike> findByMemberIdAndArticleId(Long memberId, String articleId);

	List<ArticleLike> findByMemberIdOrderByModifiedAtDesc(Long memberId);
}
