package ssafy.dokdokhae.article.controller.response;

import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import ssafy.dokdokhae.article.domain.Article;
import ssafy.dokdokhae.article.domain.AutosaveArticle;
import ssafy.dokdokhae.article.domain.AutosaveSentence;
import ssafy.dokdokhae.article.service.dto.SentenceDto;

public record ArticleDetailGetResponse(
	String id,
	String newsId,
	String title,
	String url,
	String category,
	String status,
	String rawContent,
	boolean articleLike,
	boolean articleRead,
	List<SentenceDto> sentences
) {
	public static ArticleDetailGetResponse of(Article article, AutosaveArticle autosaveArticle, boolean articleLike, boolean articleRead, Set<Integer> likedSentenceIds) {
		Map<Integer, String> translationsMap;
		if (autosaveArticle != null && autosaveArticle.getAutosaveSentences() != null) {
			translationsMap = autosaveArticle.getAutosaveSentences().stream()
				.collect(Collectors.toMap(
					AutosaveSentence::getSentenceId,
					AutosaveSentence::getUserTranslation,
					(existing, replacement) -> existing
				));
		} else {
			translationsMap = Map.of();
		}

		List<SentenceDto> sentenceDtos = article.getSentences().stream()
			.map(sentence -> {
				String userTranslation = translationsMap.get(sentence.getSentenceId());
				boolean isBookmarked = likedSentenceIds.contains(sentence.getSentenceId());
				return SentenceDto.of(sentence, userTranslation, isBookmarked);
			})
			.collect(Collectors.toList());

		return new ArticleDetailGetResponse(
			article.getId(),
			article.getNewsId(),
			article.getTitle(),
			article.getUrl(),
			article.getCategory(),
			article.getStatus(),
			article.getRawContent(),
			articleLike,
			articleRead,
			sentenceDtos
		);
	}
}
