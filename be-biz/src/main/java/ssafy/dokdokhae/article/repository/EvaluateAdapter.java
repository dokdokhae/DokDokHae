package ssafy.dokdokhae.article.repository;

import static ssafy.dokdokhae.common.exception.BizErrorCode.*;

import java.util.List;

import org.springframework.stereotype.Repository;

import lombok.RequiredArgsConstructor;
import ssafy.dokdokhae.article.domain.Article;
import ssafy.dokdokhae.article.domain.Evaluate;
import ssafy.dokdokhae.common.exception.BizException;
import ssafy.dokdokhae.member.domain.Member;

@Repository
@RequiredArgsConstructor
public class EvaluateAdapter {
	private final EvaluateRepository evaluateRepository;

	public List<Evaluate> findByMember(Member member){
		return evaluateRepository.findByMemberIdOrderByUpdatedAt(member.getId());
	}

	public boolean existByMemberAndArticle(Member member, Article article) {
		return evaluateRepository.existsByMemberIdAndArticleId(member.getId(), article.getId());
	}

	public Evaluate findByMemberAndArticle(Member member, Article article) {
		return evaluateRepository.findByMemberIdAndArticleId(member.getId(), article.getId())
			.orElseThrow(() -> new BizException(EVALUATION_NOT_FOUND));
	}
}
