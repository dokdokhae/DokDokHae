package ssafy.dokdokhae.member.domain.service;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.stereotype.Component;

import ssafy.dokdokhae.article.domain.Article;
import ssafy.dokdokhae.article.domain.Evaluate;

@Component
public class ScoreCalculator {

	public double calculateTotalScore(List<Evaluate> evaluations, List<Article> articles) {
		if (evaluations == null || evaluations.isEmpty()) {
			return 0.0;
		}

		Map<String, Article> articleMap = articles.stream()
			.collect(Collectors.toMap(Article::getId, article -> article));

		return evaluations.stream()
		    .mapToDouble(eval -> eval.calculatePoint(articleMap.get(eval.getArticleId())))
		    .sum();

	}
}
