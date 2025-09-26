package ssafy.dokdokhae.article.repository;

import static ssafy.dokdokhae.common.exception.BizErrorCode.*;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import lombok.RequiredArgsConstructor;
import ssafy.dokdokhae.article.domain.Article;
import ssafy.dokdokhae.article.domain.BookmarkLocation;
import ssafy.dokdokhae.article.domain.WordBookmark;
import ssafy.dokdokhae.article.domain.WordStatus;
import ssafy.dokdokhae.common.exception.BizException;
import ssafy.dokdokhae.member.domain.Member;
import ssafy.dokdokhae.word.domain.service.WordCacheService;

@Repository
@RequiredArgsConstructor
public class WordBookmarkAdapter {
  private final WordCacheService wordCacheService;
  private final WordBookmarkRepository wordBookmarkRepository;
  private final BookmarkLocationRepository bookmarkLocationRepository;

	@Transactional
	public void bookmarkWord(Member member, String word, Article article, Integer sentenceId) {
		WordBookmark wordBookmark = wordBookmarkRepository.findByMemberIdAndWord(member.getId(), word)
			.orElseGet(() -> {
				WordBookmark newBookmark = new WordBookmark(member.getId(), word);
				return wordBookmarkRepository.save(newBookmark);
			});

		if(bookmarkLocationRepository.existsByWordBookmarkAndArticleIdAndSentenceId(wordBookmark, article.getId(), sentenceId)){
			throw new BizException(WORD_BOOKMARK_ALREADY_BOOKMARK);
		}

		wordBookmark.addLocation(new BookmarkLocation(article.getId(), sentenceId));
	}

	@Transactional
	public void unbookmarkWord(Member member, String word) {
		WordBookmark wordBookmark = wordBookmarkRepository.findByMemberIdAndWord(member.getId(), word)
			.orElseGet(() -> new WordBookmark(member.getId(), word));

     wordCacheService.deleteWordCache(member.getId(), word);
		 wordBookmarkRepository.delete(wordBookmark);
	}

	public List<WordBookmark> findAllByMemberId(Member member) {
		return wordBookmarkRepository.findByMemberIdOrderByModifiedAt(member.getId());
	}

	public List<WordBookmark> findAllByMemberIdAndLearnedStatus(Member member, WordStatus wordStatus) {
		return wordBookmarkRepository.findAllByMemberIdAndStatusOrderByModifiedAt(member.getId(), wordStatus);
	}

	public WordBookmark findByMemberAndWord(Member member, String word) {
		return wordBookmarkRepository.findByMemberIdAndWord(member.getId(), word)
			.orElseThrow(() -> new BizException(WORD_BOOKMARK_NOT_FOUND));
	}

	@Transactional
	public void deleteBookmarkWordLocation(Member member, String word, Article article, Integer sentenceId) {
		WordBookmark wordBookmark = wordBookmarkRepository.findByMemberIdAndWord(member.getId(), word)
			.orElseThrow(() -> new BizException(WORD_BOOKMARK_NOT_FOUND));

		BookmarkLocation bookmarkLocation = bookmarkLocationRepository.findByWordBookmarkAndArticleIdAndSentenceId(wordBookmark, article.getId(), sentenceId)
			.orElseThrow(() -> new BizException(WORD_BOOKMARK_NOT_FOUND));

		wordBookmark.getLocations().remove(bookmarkLocation);

		bookmarkLocationRepository.delete(bookmarkLocation);

		if (wordBookmark.getLocations().isEmpty()) {
			wordBookmarkRepository.delete(wordBookmark);
		}
	}

	public boolean isBookmarkWord(Member member, String word, Article article, Integer sentenceId) {
		Optional<WordBookmark> wordOpt = wordBookmarkRepository.findByMemberIdAndWord(member.getId(), word);
		if(wordOpt.isEmpty()) return false;

		WordBookmark wordBookmark = wordOpt.get();
		return bookmarkLocationRepository.existsByWordBookmarkAndArticleIdAndSentenceId(wordBookmark, article.getId(), sentenceId);
	}
}
