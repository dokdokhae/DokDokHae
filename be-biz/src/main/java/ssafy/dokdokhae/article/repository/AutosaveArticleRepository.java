package ssafy.dokdokhae.article.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;

import ssafy.dokdokhae.article.domain.AutosaveArticle;

public interface AutosaveArticleRepository extends MongoRepository<AutosaveArticle, String> {
	Optional<AutosaveArticle> findByMemberIdAndArticleId(Long memberId, String articleId);

	List<AutosaveArticle> findAllByMemberId(Long id);
}
