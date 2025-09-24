package ssafy.dokdokhae.article.controller.response;

import java.util.List;
import java.util.Set;

import ssafy.dokdokhae.article.domain.Article;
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
	public static ArticleDetailGetResponse of(Article article, boolean articleLike, boolean articleRead, Set<Integer> likedSentenceIds) {
		List<SentenceDto> sentenceDtos = article.getSentences().stream()
			.map(sentence -> SentenceDto.of(
				sentence, likedSentenceIds.contains(sentence.getSentenceId())
			))
			.toList();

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
