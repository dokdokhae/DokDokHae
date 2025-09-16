package ssafy.dokdokhae.article.controller.response;

import ssafy.dokdokhae.article.domain.Article;

public record ArticleDetailGetResponse(Article article, boolean isLike) {
	public static ArticleDetailGetResponse of (Article article, boolean isLike) {
		return new ArticleDetailGetResponse(article, isLike);
	}
}
