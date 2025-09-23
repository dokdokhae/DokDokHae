package ssafy.dokdokhae.article.domain;

import static lombok.AccessLevel.*;
import static org.springframework.data.mongodb.core.mapping.FieldType.*;
import static ssafy.dokdokhae.common.exception.BizErrorCode.*;

import java.time.Instant;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.stream.Collectors;

import org.apache.commons.lang3.StringUtils;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;
import org.springframework.data.mongodb.core.mapping.MongoId;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import ssafy.dokdokhae.common.exception.BizException;

@Document("article")
@NoArgsConstructor(access = PROTECTED)
@AllArgsConstructor(access = PRIVATE)
@Builder
@Getter
public class Article {
	@MongoId(targetType = OBJECT_ID)
	private String id;

	@Field("news_id")
	private String newsId;

	private String title;

	private String url;

	@Field("published_at")
	private Instant publishedAt;

	private String category;

	private String status;

	@Field("raw_content")
	private String rawContent;

	@Field("url_to_image")
	private String urlToImage;

	private List<Sentence> sentences;

	private Double difficulty;

	private Instant createdAt;
	private Instant updatedAt;

	public void validateSentenceExists(Integer sentenceId) {
		boolean sentenceExists = this.sentences.stream()
			.anyMatch(sentence -> sentence.getSentenceId().equals(sentenceId));

		if (!sentenceExists) {
			throw new BizException(SENTENCE_NOT_FOUND);
		}
	}

	public String getSummary(int lineCount) {
		if(StringUtils.isBlank(rawContent)){
			return "";
		}

		return this.rawContent.lines()
			.limit(lineCount)
			.collect(Collectors.joining("\n"));
	}

	public String getFormatPublishedAt() {
		DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");
		return getPublishedAt()
			.atZone(ZoneId.of("Asia/Seoul"))
			.format(formatter);
	}
}
