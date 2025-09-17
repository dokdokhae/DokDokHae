package ssafy.dokdokhae.article.domain;

import org.springframework.data.mongodb.core.mapping.Field;

import lombok.Getter;

@Getter
public class Token {
	private String text;
	private String lemma;

	@Field("ner_tag")
	private String nerTag;

	@Field("dep_tag")
	private String depTag;

	@Field("head_token_text")
	private String headTokenText;
}
