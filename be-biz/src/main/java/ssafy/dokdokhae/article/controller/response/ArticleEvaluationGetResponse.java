package ssafy.dokdokhae.article.controller.response;

import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.function.Function;
import java.util.stream.Collectors;

import ssafy.dokdokhae.article.domain.Article;
import ssafy.dokdokhae.article.domain.Evaluate;
import ssafy.dokdokhae.article.domain.EvaluateDetail;

public record ArticleEvaluationGetResponse(
	int score,
	List<EvaluatedSentenceDetail> sentences
) {
	public record EvaluatedSentenceDetail(
		Integer sentenceId,
		String sentence,
		String userTranslation,
		String modelTranslation,
		String aiFeedback,
		boolean isCorrect,
		boolean sentenceLike
	) {}

	public static ArticleEvaluationGetResponse of(Evaluate evaluation, Article article, Set<Integer> likedSentenceIds) {
		Map<Integer, EvaluateDetail> evaluationDetailMap = evaluation.getAnalysis().stream()
			.collect(Collectors.toMap(EvaluateDetail::getSentenceId, Function.identity()));

		List<EvaluatedSentenceDetail> sentenceDetails = article.getSentences().stream()
			.map(originalSentence -> {
				Integer sentenceId = originalSentence.getSentenceId();
				EvaluateDetail evalDetail = evaluationDetailMap.get(sentenceId);
				boolean sentenceLike = likedSentenceIds.contains(sentenceId);

				String userTranslation = (evalDetail != null) ? evalDetail.getUserTranslation() : null;
				boolean isCorrect = (evalDetail != null) && evalDetail.isCorrect();

				return new EvaluatedSentenceDetail(
					sentenceId,
					originalSentence.getText(),
					userTranslation,
					originalSentence.getTranslation(),
					evalDetail == null ? null : evalDetail.getFeedback(),
					isCorrect,
					sentenceLike
				);
			})
			.toList();

		return new ArticleEvaluationGetResponse(evaluation.getScore(), sentenceDetails);
	}
}
