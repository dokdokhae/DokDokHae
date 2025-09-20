package ssafy.dokdokhae.article.repository;

import java.util.List;

import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import lombok.RequiredArgsConstructor;
import ssafy.dokdokhae.article.domain.Article;
import ssafy.dokdokhae.article.domain.BookmarkLocation;
import ssafy.dokdokhae.article.domain.WordBookmark;
import ssafy.dokdokhae.article.domain.WordStatus;
import ssafy.dokdokhae.member.domain.Member;

@Repository
@RequiredArgsConstructor
public class WordBookmarkAdapter {
	private final WordBookmarkRepository wordBookmarkRepository;

	@Transactional
	public void bookmarkWord(Member member, String word, Article article, Integer sentenceId) {
		WordBookmark wordBookmark = wordBookmarkRepository.findByMemberIdAndWord(member.getId(), word)
			.orElseGet(() -> new WordBookmark(member.getId(), word));

		wordBookmark.addLocation(new BookmarkLocation(article.getId(), sentenceId));

		if (wordBookmark.getId() == null) {
			wordBookmarkRepository.save(wordBookmark);
		}
	}

	@Transactional
	public void unbookmarkWord(Member member, String word) {
		WordBookmark wordBookmark = wordBookmarkRepository.findByMemberIdAndWord(member.getId(), word)
			.orElseGet(() -> new WordBookmark(member.getId(), word));

		 wordBookmarkRepository.delete(wordBookmark);
	}

	public List<WordBookmark> findAllByMemberId(Member member) {
		return wordBookmarkRepository.findByMemberId(member.getId());
	}

	public List<WordBookmark> findAllByMemberIdAndLearnedStatus(Member member, WordStatus wordStatus) {
		return wordBookmarkRepository.findAllByMemberIdAndStatus(member.getId(), wordStatus);
	}
}
