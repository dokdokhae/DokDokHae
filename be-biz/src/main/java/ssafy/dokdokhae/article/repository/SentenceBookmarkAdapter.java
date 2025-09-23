package ssafy.dokdokhae.article.repository;

import static ssafy.dokdokhae.common.exception.BizErrorCode.*;

import java.util.List;

import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import lombok.RequiredArgsConstructor;
import ssafy.dokdokhae.article.domain.Article;
import ssafy.dokdokhae.article.domain.SentenceBookmark;
import ssafy.dokdokhae.common.exception.BizException;
import ssafy.dokdokhae.member.domain.Member;

@Repository
@RequiredArgsConstructor
public class SentenceBookmarkAdapter {
	private final SentenceBookmarkRepository sentenceBookmarkRepository;

	@Transactional
	public void bookmarkSentence(Member member, Article article, Integer sentenceId) {
		sentenceBookmarkRepository.findByMemberIdAndArticleIdAndSentenceId(member.getId(), article.getId(), sentenceId)
			.ifPresent(like -> {
				throw new BizException(SENTENCE_ALREADY_BOOKMARK);
			});

		sentenceBookmarkRepository.save(new SentenceBookmark(member, article, sentenceId));
	}

	@Transactional
	public void unbookmarkSentence(Member member, Article article, Integer sentenceId) {
		SentenceBookmark sentenceBookmark = sentenceBookmarkRepository.findByMemberIdAndArticleIdAndSentenceId(member.getId(), article.getId(), sentenceId)
			.orElseThrow(() -> new BizException(SENTENCE_BOOKMARK_NOT_FOUND));

		sentenceBookmarkRepository.delete(sentenceBookmark);
	}

	@Transactional(readOnly = true)
	public List<SentenceBookmark> findAllByMemberAndArticle(Member member, Article article) {
		return sentenceBookmarkRepository.findAllByMemberIdAndArticleIdOrderByModifiedAt(member.getId(), article.getId());
	}

	@Transactional(readOnly = true)
	public boolean existsByMemberAndArticleAndSentenceId(Member member, Article article, Integer sentenceId) {
		return sentenceBookmarkRepository.existsByMemberIdAndArticleIdAndSentenceId(member.getId(), article.getId(), sentenceId);
	}
}
