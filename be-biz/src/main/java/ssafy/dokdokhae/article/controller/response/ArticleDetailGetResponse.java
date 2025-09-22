package ssafy.dokdokhae.article.controller.response;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Set;

import ssafy.dokdokhae.article.domain.Article;
import ssafy.dokdokhae.article.service.dto.SentenceDto;

public record ArticleDetailGetResponse(
	String id,
	String newsId,
	String title,
	String url,
	LocalDateTime publishedAt,
	String category,
	String status,
	String rawContent,
	String thumbnail,
	boolean articleLike,
	List<SentenceDto> sentences
) {
	public static ArticleDetailGetResponse of(Article article, boolean isArticleLike, Set<Integer> likedSentenceIds) {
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
			article.getPublishedAt(),
			article.getCategory(),
			article.getStatus(),
			article.getRawContent(),
			article.getThumbnail(),
			isArticleLike,
			sentenceDtos
		);
	}
}
