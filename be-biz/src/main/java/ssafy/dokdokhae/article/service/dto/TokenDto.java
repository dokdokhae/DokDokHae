package ssafy.dokdokhae.article.service.dto;

import ssafy.dokdokhae.article.domain.Token;

public record TokenDto(
	String text,
	String lemma,
	String nerTag,
	String depTag,
	String headTokenText
) {
	public static TokenDto of(Token token) {
		return new TokenDto(
			token.getText(),
			token.getLemma(),
			token.getNerTag(),
			token.getDepTag(),
			token.getHeadTokenText()
		);
	}
}
