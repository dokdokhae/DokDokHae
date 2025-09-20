package ssafy.dokdokhae.member.controller;

import java.util.Map;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import lombok.RequiredArgsConstructor;
import ssafy.dokdokhae.common.docs.MemberControllerDocs;
import ssafy.dokdokhae.common.response.ApiSuccessResponse;
import ssafy.dokdokhae.common.security.annotation.AuthMember;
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

	@PostMapping("/test")
	public ApiSuccessResponse<Void> initTest(@AuthMember Member member) {
		memberService.initTest(member);
		return ApiSuccessResponse.of();
	}

	@GetMapping("/test")
	public ApiSuccessResponse<Map<String, Boolean>> testInit(@AuthMember Member member) {
		return ApiSuccessResponse.of(Map.of("testInit", member.isInit()));
	}

	@GetMapping
	public ApiSuccessResponse<MemberScoreGetResponse> totalScore(@AuthMember Member member) {
		double totalScore = scoreService.getTotalScoreByMember(member);
		return ApiSuccessResponse.of(MemberScoreGetResponse.of(totalScore));
	}
}
