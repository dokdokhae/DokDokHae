package ssafy.dokdokhae.member.controller;

import java.util.Map;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import ssafy.dokdokhae.article.controller.request.WordBookmarkDeleteRequest;
import ssafy.dokdokhae.article.domain.WordStatus;
import ssafy.dokdokhae.article.service.WordBookmarkService;
import ssafy.dokdokhae.common.docs.MemberControllerDocs;
import ssafy.dokdokhae.common.response.ApiSuccessResponse;
import ssafy.dokdokhae.common.security.annotation.AuthMember;
import ssafy.dokdokhae.member.controller.request.WordStatusUpdateRequest;
import ssafy.dokdokhae.member.controller.response.BookmarkWordGetListResponse;
import ssafy.dokdokhae.member.controller.response.MemberScoreGetResponse;
import ssafy.dokdokhae.member.domain.Member;
import ssafy.dokdokhae.member.service.MemberService;
import ssafy.dokdokhae.member.service.ScoreService;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/biz/v1/me")
public class MemberController implements MemberControllerDocs {
	private final MemberService memberService;
	private final ScoreService scoreService;
	private final WordBookmarkService wordBookmarkService;

	@PostMapping("/test")
	public ApiSuccessResponse<Void> initTest(@AuthMember Member member) {
		memberService.initTest(member);
		return ApiSuccessResponse.of();
	}

	@GetMapping("/test")
	public ApiSuccessResponse<Map<String, Boolean>> testInit(@AuthMember Member member) {
		return ApiSuccessResponse.of(Map.of("testInit", member.isInit()));
	}

	@GetMapping("/score")
	public ApiSuccessResponse<MemberScoreGetResponse> totalScore(@AuthMember Member member) {
		double totalScore = scoreService.getTotalScoreByMember(member);
		return ApiSuccessResponse.of(MemberScoreGetResponse.of(totalScore));
	}

	@GetMapping
	public ApiSuccessResponse<Map<String, String>> info(@AuthMember Member member) {
		return ApiSuccessResponse.of(Map.of("name",  member.getName()));
	}

	@GetMapping("/words")
	public ApiSuccessResponse<BookmarkWordGetListResponse> getBookmarkWords(
		@AuthMember Member member,
		@RequestParam(value = "learnedStatus", required = false) WordStatus wordStatus
	) {
		return ApiSuccessResponse.of(new BookmarkWordGetListResponse(memberService.findBookmarkedWordsByStatus(member, wordStatus)));
	}

	@PutMapping("/word")
	public ApiSuccessResponse<Void> changeBookmarkWord(
		@AuthMember Member member,
		@RequestBody WordStatusUpdateRequest request
	) {
		memberService.updateBookmarkWord(member, request);
		return ApiSuccessResponse.of();
	}

	@DeleteMapping("/word")
	public ApiSuccessResponse<Void> unbookmarkWord(@AuthMember Member member, @Valid @RequestBody WordBookmarkDeleteRequest request) {
		wordBookmarkService.unbookmarkWord(member, request);
		return ApiSuccessResponse.of();
	}
}
