package ssafy.dokdokhae.article.domain;

import org.springframework.data.mongodb.core.mapping.Field;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class EvaluateDetail {
	@Field("sentence_id")
	private int sentenceId;

	@Field("user_translation")
	private String userTranslation;

	@Field("is_correct")
	private boolean isCorrect;

	private String feedback;
}
