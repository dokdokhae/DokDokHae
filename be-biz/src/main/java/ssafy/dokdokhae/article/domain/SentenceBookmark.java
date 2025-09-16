package ssafy.dokdokhae.article.domain;

import static jakarta.persistence.GenerationType.*;
import static lombok.AccessLevel.*;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import ssafy.dokdokhae.common.domain.BaseEntity;
import ssafy.dokdokhae.member.domain.Member;

@Entity
@Table(name = "SENTENCE_BOOKMARK")
@NoArgsConstructor(access = PROTECTED)
@AllArgsConstructor(access = PRIVATE)
@Getter
public class SentenceBookmark extends BaseEntity {
	@Id
	@GeneratedValue(strategy = IDENTITY)
	@Column(name = "sentence_bookmark_id")
	private Long id;

	@Column(nullable = false)
	private Long memberId;

	@Column(nullable = false)
	private String articleId;

	@Column(nullable = false)
	private Integer sentenceId;

	@Builder
	public SentenceBookmark(Member member, Article article, Integer sentenceId) {
		this.memberId = member.getId();
		this.articleId = article.getId();
		this.sentenceId = sentenceId;
	}
}
