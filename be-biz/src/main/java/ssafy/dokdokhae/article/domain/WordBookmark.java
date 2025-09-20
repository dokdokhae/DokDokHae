package ssafy.dokdokhae.article.domain;

import static jakarta.persistence.CascadeType.*;
import static jakarta.persistence.EnumType.*;
import static jakarta.persistence.GenerationType.*;
import static lombok.AccessLevel.*;
import static ssafy.dokdokhae.article.domain.WordStatus.*;

import java.util.ArrayList;
import java.util.List;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import ssafy.dokdokhae.common.domain.BaseEntity;

@Entity
@Table(name = "WORD_BOOKMARK")
@NoArgsConstructor(access = PROTECTED)
@AllArgsConstructor(access = PRIVATE)
@Getter
public class WordBookmark extends BaseEntity {
	@Id
	@GeneratedValue(strategy = IDENTITY)
	@Column(name = "word_bookmark_id")
	private Long id;

	private Long memberId;

	private String word;

	@Enumerated(STRING)
	private WordStatus status;

	@OneToMany(mappedBy = "wordBookmark", cascade = ALL, orphanRemoval = true)
	private List<BookmarkLocation> locations = new ArrayList<>();

	public WordBookmark(Long memberId, String word) {
		this.memberId = memberId;
		this.word = word;
		this.status = STUDYING;
	}

	public void addLocation(BookmarkLocation location) {
		this.locations.add(location);
		location.changeWordBookmark(this);
		this.status = STUDYING;
	}

	public void changeStatus(WordStatus status) {
		this.status = status;
	}
}
