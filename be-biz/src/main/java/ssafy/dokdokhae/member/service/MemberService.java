package ssafy.dokdokhae.member.service;

import java.util.ArrayList;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import ssafy.dokdokhae.article.domain.BookmarkLocation;
import ssafy.dokdokhae.article.domain.Sentence;
import ssafy.dokdokhae.article.domain.WordBookmark;
import ssafy.dokdokhae.article.domain.WordStatus;
import ssafy.dokdokhae.article.repository.ArticleAdapter;
import ssafy.dokdokhae.article.repository.WordBookmarkAdapter;
import ssafy.dokdokhae.member.controller.request.WordStatusUpdateRequest;
import ssafy.dokdokhae.member.controller.response.BookmarkWordGetResponse;
import ssafy.dokdokhae.member.controller.response.ExampleSentenceResponse;
import ssafy.dokdokhae.member.domain.Member;
import ssafy.dokdokhae.member.repository.MemberAdapter;
import ssafy.dokdokhae.word.domain.service.WordCacheService;
import ssafy.dokdokhae.word.domain.service.response.WordCacheResponse;

@Service
@RequiredArgsConstructor
public class MemberService {

  private final MemberAdapter memberAdapter;
  private final WordCacheService wordCacheService;
  private final WordBookmarkAdapter wordBookmarkAdapter;
  private final ArticleAdapter articleAdapter;

  public List<BookmarkWordGetResponse> findBookmarkedWordsByStatus(Member member, WordStatus wordStatus) {
    List<WordBookmark> bookmarks;

    if (wordStatus == null) {
      bookmarks = wordBookmarkAdapter.findAllByMemberId(member);
    } else {
      bookmarks = wordBookmarkAdapter.findAllByMemberIdAndLearnedStatus(member, wordStatus);
    }

    List<BookmarkWordGetResponse> bookmarkWordGetResponses = new ArrayList<>();

    for (WordBookmark bookmark : bookmarks) {
      List<BookmarkLocation> locations = bookmark.getLocations();
      List<ExampleSentenceResponse> examples = new ArrayList<>();
      WordCacheResponse wordMeaningsAndPos = wordCacheService.getMeaningsAndPos(bookmark.getWord());
      for (BookmarkLocation location : locations) {
        Sentence sentence = articleAdapter.findById(location.getArticleId()).getSentences()
            .get(location.getSentenceId());
        examples.add(
            new ExampleSentenceResponse(location.getArticleId(), sentence.getText(), sentence.getTranslation()));
      }
      bookmarkWordGetResponses.add(
          new BookmarkWordGetResponse(bookmark.getWord(), wordMeaningsAndPos.meanings(), wordMeaningsAndPos.pos(),
              bookmark.getStatus(), true, examples));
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
}
