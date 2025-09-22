package ssafy.dokdokhae.article.domain;

import static jakarta.persistence.FetchType.*;
import static jakarta.persistence.GenerationType.*;
import static lombok.AccessLevel.*;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import ssafy.dokdokhae.common.domain.BaseEntity;

@Entity
@Table(name = "BOOKMARK_LOCATION")
@NoArgsConstructor(access = PROTECTED)
@AllArgsConstructor(access = PRIVATE)
@Getter
public class BookmarkLocation extends BaseEntity {
	@Id
	@GeneratedValue(strategy = IDENTITY)
	@Column(name = "bookmark_location_id")
	Long id;

	@ManyToOne(fetch = LAZY)
	@JoinColumn(name = "word_bookmark_id", nullable = false)
	private WordBookmark wordBookmark;

	@Column(nullable = false)
	private String articleId;

	@Column(nullable = false)
	private Integer sentenceId;

	public void changeWordBookmark(WordBookmark wordBookmark) {
		this.wordBookmark = wordBookmark;
	}

	@Builder
	public BookmarkLocation(String articleId, Integer sentenceId) {
		this.articleId = articleId;
		this.sentenceId = sentenceId;
	}
}
