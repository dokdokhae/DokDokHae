package ssafy.dokdokhae.article.service.dto;

import ssafy.dokdokhae.article.domain.Article;

public record ArticleDto(
	String articleId,
	String title,
	String content,
	String category,
	String publishedAt,
	String url,
	String urlToImage, 
	Double exp,
	boolean articleLike,
	boolean articleRead
) {
	public static ArticleDto of(Article article, boolean articleLike, boolean articleRead) {
		return new ArticleDto(
			article.getId(),
			article.getTitle(),
			article.getSummary(2),
			article.getCategory(),
			article.getFormatPublishedAt(),
			article.getUrl(),
			article.getUrlToImage(),
			article.getDifficulty(),
			articleLike,
			articleRead
		);
	}
}
