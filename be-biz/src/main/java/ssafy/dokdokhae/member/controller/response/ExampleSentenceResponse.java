package ssafy.dokdokhae.member.controller.response;

import ssafy.dokdokhae.article.domain.Sentence;

public record ExampleSentenceResponse(
	String articleId,
	String sentence,
	String translation
) {
	public static ExampleSentenceResponse of(String articleId, Sentence sentence) {
		return new ExampleSentenceResponse(articleId, sentence.getText(),  sentence.getTranslation());
	}
}
