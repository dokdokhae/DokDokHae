package ssafy.dokdokhae.article.repository;

import static ssafy.dokdokhae.common.exception.BizErrorCode.*;

import java.util.List;

import org.springframework.stereotype.Repository;

import lombok.RequiredArgsConstructor;
import ssafy.dokdokhae.article.domain.Article;
import ssafy.dokdokhae.common.exception.BizException;

@Repository
@RequiredArgsConstructor
public class ArticleAdapter {
	private final ArticleRepository articleRepository;

	public Article findById(String articleId) {
		return articleRepository.findById(articleId)
			.orElseThrow(() -> new BizException(ARTICLE_NOT_FOUND));
	}

	public List<Article> findAllById(List<String> articleIds) {
		return articleRepository.findAllById(articleIds);
	}

	public List<Article> findByKeyword(String keyword) {
		return articleRepository.findByTitleContainingIgnoreCase(keyword);
	}
}
