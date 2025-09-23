package ssafy.dokdokhae.article.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;

import ssafy.dokdokhae.article.domain.Article;

public interface ArticleRepository extends MongoRepository<Article, String> {
	List<Article> findByTitleContainingIgnoreCase(String keyword);
}
