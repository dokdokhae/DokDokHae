package ssafy.dokdokhae.article.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;

import ssafy.dokdokhae.article.domain.Evaluate;

public interface EvaluateRepository extends MongoRepository<Evaluate, String> {
	List<Evaluate> findByMemberId(Long memberId);

	boolean existsByMemberIdAndArticleId(Long memberId, String articleId);
}

