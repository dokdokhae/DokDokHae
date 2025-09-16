package ssafy.dokdokhae.article.domain;

import java.util.List;

import org.springframework.data.mongodb.core.mapping.Field;

import lombok.Getter;

@Getter
public class Sentence {
	@Field("sentence_id")
	private Integer sentenceId;

	private String text;
	private String translation;

	@Field("is_paragraph_end")
	private boolean paragraphEnd;

	private List<Token> tokens;
}
