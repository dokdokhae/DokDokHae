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
import ssafy.dokdokhae.common.domain.BaseEntity;
import ssafy.dokdokhae.member.domain.Member;

@Entity
@Table(name = "ARTICLE_LIKE")
@NoArgsConstructor(access = PROTECTED)
@AllArgsConstructor(access = PRIVATE)
@Getter
public class ArticleLike extends BaseEntity {
	@Id
	@GeneratedValue(strategy = IDENTITY)
	@Column(name = "article_like_id")
	private Long id;

	@Column(nullable = false)
	private Long memberId;

	@Column(nullable = false)
	private String articleId;

	@Builder
	public ArticleLike(Member member, Article article) {
		this.memberId = member.getId();
		this.articleId = article.getId();
	}
}
