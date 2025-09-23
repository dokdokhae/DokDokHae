package ssafy.dokdokhae.article.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;

import ssafy.dokdokhae.article.domain.Evaluate;

public interface EvaluateRepository extends MongoRepository<Evaluate, String> {
	List<Evaluate> findByMemberId(Long memberId);
	List<Evaluate> findByMemberIdOrderByUpdatedAt(Long userId);

	boolean existsByMemberIdAndArticleId(Long memberId, String articleId);

	Optional<Evaluate> findByMemberIdAndArticleId(Long memberId, String articleId);
}

