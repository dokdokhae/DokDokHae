package ssafy.dokdokhae.article.domain;

import static lombok.AccessLevel.*;
import static org.springframework.data.mongodb.core.mapping.FieldType.*;

import java.time.Instant;
import java.util.List;

import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;
import org.springframework.data.mongodb.core.mapping.MongoId;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Document("article_autosave")
@NoArgsConstructor(access = PROTECTED)
@AllArgsConstructor(access = PRIVATE)
@Builder
@Getter
public class AutosaveArticle {
	@MongoId(targetType = OBJECT_ID)
	private String id;

	@Field("member_id")
	private Long memberId;

	@Field("article_id")
	private String articleId;

	List<AutosaveSentence> autosaveSentences;

	private Instant createdAt;


	public void updateSentences(List<AutosaveSentence> newSentences) {
		this.autosaveSentences = newSentences;
	}
}
