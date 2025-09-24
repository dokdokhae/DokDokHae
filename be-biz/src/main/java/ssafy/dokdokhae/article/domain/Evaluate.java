package ssafy.dokdokhae.article.domain;

import static org.springframework.data.mongodb.core.mapping.FieldType.*;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;
import org.springframework.data.mongodb.core.mapping.MongoId;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "evaluate")
public class Evaluate {
	@MongoId(targetType = OBJECT_ID)
	String id;

	@Field("member_id")
	private Long memberId;

	@Field("article_id")
	private String articleId;

	private int score;

	private List<EvaluateDetail> analysis;

	private String feedback;

	private LocalDateTime createdAt;
	private LocalDateTime updatedAt;

	public double calculatePoint(Article article) {
		if (article == null || article.getDifficulty() == null) {
			return this.score;
		}
		return this.score + article.getDifficulty();
	}

	public String getAiFeedback() {
		return feedback;
	}
}
