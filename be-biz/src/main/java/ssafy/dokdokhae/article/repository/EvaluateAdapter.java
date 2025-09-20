package ssafy.dokdokhae.article.repository;

import java.util.List;

import org.springframework.stereotype.Repository;

import lombok.RequiredArgsConstructor;
import ssafy.dokdokhae.article.domain.Evaluate;

@Repository
@RequiredArgsConstructor
public class EvaluateAdapter {
	private final  EvaluateRepository evaluateRepository;

	public List<Evaluate> findByMemberId(Long memberId){
		return evaluateRepository.findByMemberId(memberId);
	}
}
