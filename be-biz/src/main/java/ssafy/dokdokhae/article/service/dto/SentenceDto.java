package ssafy.dokdokhae.article.service.dto;

import java.util.List;

import ssafy.dokdokhae.article.domain.Sentence;

public record SentenceDto(
	Integer sentenceId,
	String text,
	String translation,
	boolean paragraphEnd,
	boolean sentenceLike,
	List<TokenDto> tokens
) {
	public static SentenceDto of(Sentence sentence, boolean isLiked) {
		List<TokenDto> tokenDtos = sentence.getTokens().stream()
			.map(TokenDto::of)
			.toList();

		return new SentenceDto(
			sentence.getSentenceId(),
			sentence.getText(),
			sentence.getTranslation(),
			sentence.isParagraphEnd(),
			isLiked,
			tokenDtos
		);
	}
}
