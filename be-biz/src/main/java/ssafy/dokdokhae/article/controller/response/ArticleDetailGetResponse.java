package ssafy.dokdokhae.article.controller.response;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Set;

import ssafy.dokdokhae.article.domain.Article;
import ssafy.dokdokhae.article.domain.Sentence;
import ssafy.dokdokhae.article.domain.Token;

public record ArticleDetailGetResponse(
	String id,
	String newsId,
	String title,
	String url,
	LocalDateTime publishedAt,
	String category,
	String status,
	String rawContent,
	String thumbnail,
	boolean articleLike,
	List<SentenceDto> sentences
) {
	public static ArticleDetailGetResponse of(Article article, boolean isArticleLike, Set<Integer> likedSentenceIds) {
		List<SentenceDto> sentenceDtos = article.getSentences().stream()
			.map(sentence -> SentenceDto.of(
				sentence, likedSentenceIds.contains(sentence.getSentenceId())
			))
			.toList();

		return new ArticleDetailGetResponse(
			article.getId(),
			article.getNewsId(),
			article.getTitle(),
			article.getUrl(),
			article.getPublishedAt(),
			article.getCategory(),
			article.getStatus(),
			article.getRawContent(),
			article.getThumbnail(),
			isArticleLike,
			sentenceDtos
		);
	}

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
				.map(TokenDto::from)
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

		public record TokenDto(
			String text,
			String lemma,
			String nerTag,
			String depTag,
			String headTokenText
		) {
			public static TokenDto from(Token token) {
				return new TokenDto(
					token.getText(),
					token.getLemma(),
					token.getNerTag(),
					token.getDepTag(),
					token.getHeadTokenText()
				);
			}
		}
	}
}
