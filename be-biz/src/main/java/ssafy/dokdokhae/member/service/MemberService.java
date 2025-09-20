package ssafy.dokdokhae.member.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import lombok.RequiredArgsConstructor;
import ssafy.dokdokhae.article.domain.ArticleLike;
import ssafy.dokdokhae.article.service.dto.ArticleDto;
import ssafy.dokdokhae.article.domain.Article;
import ssafy.dokdokhae.article.domain.BookmarkLocation;
import ssafy.dokdokhae.article.domain.Evaluate;
import ssafy.dokdokhae.article.domain.Sentence;
import ssafy.dokdokhae.article.domain.WordBookmark;
import ssafy.dokdokhae.article.domain.WordStatus;
import ssafy.dokdokhae.article.repository.ArticleAdapter;
import ssafy.dokdokhae.article.repository.ArticleLikeAdapter;
import ssafy.dokdokhae.article.repository.EvaluateAdapter;
import ssafy.dokdokhae.article.repository.WordBookmarkAdapter;
import ssafy.dokdokhae.member.controller.request.WordStatusUpdateRequest;
import ssafy.dokdokhae.member.controller.response.BookmarkWordGetResponse;
import ssafy.dokdokhae.member.controller.response.ExampleSentenceResponse;
import ssafy.dokdokhae.member.domain.Member;
import ssafy.dokdokhae.member.repository.MemberAdapter;

@Service
@RequiredArgsConstructor
public class MemberService {
	private final MemberAdapter memberAdapter;
	private final WordBookmarkAdapter wordBookmarkAdapter;
	private final ArticleAdapter articleAdapter;
	private final EvaluateAdapter evaluateAdapter;
	private final ArticleLikeAdapter articleLikeAdapter;

	public List<BookmarkWordGetResponse> findBookmarkedWordsByStatus(Member member, WordStatus wordStatus) {
		List<WordBookmark> bookmarks;

		if (wordStatus == null) {
			bookmarks = wordBookmarkAdapter.findAllByMemberId(member);
		} else {
			bookmarks = wordBookmarkAdapter.findAllByMemberIdAndLearnedStatus(member, wordStatus);
		}

		List<BookmarkWordGetResponse> bookmarkWordGetResponses = new ArrayList<>();

		for(WordBookmark bookmark : bookmarks) {
			List<BookmarkLocation> locations = bookmark.getLocations();
			List<ExampleSentenceResponse> examples = new ArrayList<>();
			for(BookmarkLocation location : locations) {
				Sentence sentence = articleAdapter.findById(location.getArticleId()).getSentences().get(location.getSentenceId());
				examples.add(new ExampleSentenceResponse(location.getArticleId(), sentence.getText(), sentence.getTranslation()));
			}
			bookmarkWordGetResponses.add(new BookmarkWordGetResponse(bookmark.getWord(), null, bookmark.getStatus(), true, examples));
		}

		return bookmarkWordGetResponses;
	}

	@Transactional
	public void initTest(Member member) {
		Member findMember = memberAdapter.findById(member.getId());
		findMember.updateInit();
	}

	@Transactional
	public void updateBookmarkWord(Member member, WordStatusUpdateRequest request) {
		WordBookmark wordBookmark = wordBookmarkAdapter.findByMemberAndWord(member, request.word());
		wordBookmark.changeStatus(request.wordStatus());
	}

	@Transactional(readOnly = true)
	public List<ArticleDto> getLikeArticles(Member member) {
		List<ArticleDto> articleDtos = new ArrayList<>();

		List<ArticleLike> articleLikes = articleLikeAdapter.findByMember(member);
		for(ArticleLike articleLike : articleLikes) {
			Article article = articleAdapter.findById(articleLike.getArticleId());
			boolean articleRead = evaluateAdapter.existByMemberAndArticle(member, article);
			articleDtos.add(ArticleDto.of(article, true, articleRead));
		}

		return articleDtos;
	}

	@Transactional(readOnly = true)
	public List<ArticleDto> getReadArticles(Member member) {
		List<ArticleDto> articleDtos = new ArrayList<>();

		List<Evaluate> evaluates = evaluateAdapter.findByMember(member);
		for(Evaluate evaluate : evaluates) {
			Article article = articleAdapter.findById(evaluate.getArticleId());
			boolean articleLike = articleLikeAdapter.existByMemberAndArticle(member, article);
			articleDtos.add(ArticleDto.of(article, articleLike, true));
		}

		return articleDtos;
	}
}
