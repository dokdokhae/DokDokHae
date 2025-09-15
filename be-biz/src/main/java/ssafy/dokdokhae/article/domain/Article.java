package ssafy.dokdokhae.article.domain;

import static lombok.AccessLevel.*;
import static org.springframework.data.mongodb.core.mapping.FieldType.*;

import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.MongoId;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Document("article")
@NoArgsConstructor(access = PROTECTED)
@AllArgsConstructor(access = PRIVATE)
@Builder
@Getter
public class Article {
	@MongoId(targetType = OBJECT_ID)
	private String id;

	private String title;

	public Article(String title) {
		this.title = title;
	}
}
