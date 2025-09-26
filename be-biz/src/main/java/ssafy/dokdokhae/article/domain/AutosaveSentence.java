package ssafy.dokdokhae.article.domain;

import org.springframework.data.mongodb.core.mapping.Field;

import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor
public class AutosaveSentence {
	@Field("sentence_id")
	private Integer sentenceId;

	@Field("user_translation")
	private String userTranslation;
}
