package ssafy.dokdokhae.article.controller.response;

import java.util.List;

import ssafy.dokdokhae.article.service.dto.ArticleDto;

public record ArticleGetResponse(List<ArticleDto> articles) {
}
