package ssafy.dokdokhae.article.repository;

import static ssafy.dokdokhae.common.exception.BizErrorCode.*;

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
}
