package ssafy.dokdokhae.member.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import lombok.RequiredArgsConstructor;
import ssafy.dokdokhae.article.domain.Article;
import ssafy.dokdokhae.article.domain.Evaluate;
import ssafy.dokdokhae.article.repository.ArticleAdapter;
import ssafy.dokdokhae.article.repository.EvaluateAdapter;
import ssafy.dokdokhae.member.domain.Member;
import ssafy.dokdokhae.member.domain.service.ScoreCalculator;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ScoreService {
	private final EvaluateAdapter evaluateAdapter;
	private final ArticleAdapter articleAdapter;
	private final ScoreCalculator scoreCalculator;

	public double getTotalScoreByMember(Member member) {
		List<Evaluate> evaluations = evaluateAdapter.findByMemberId(member.getId());

		List<String> articleIds = evaluations.stream()
			.map(Evaluate::getArticleId)
			.distinct()
			.toList();

		List<Article> articles = articleAdapter.findAllById(articleIds);

		return scoreCalculator.calculateTotalScore(evaluations, articles);
	}
}
