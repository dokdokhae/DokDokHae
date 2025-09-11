package ssafy.dokdokhae.common.docs;

import java.util.Map;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import ssafy.dokdokhae.common.response.ApiSuccessResponse;
import ssafy.dokdokhae.common.security.annotation.AuthMember;
import ssafy.dokdokhae.member.domain.Member;

@Tag(name = "Token API")
public interface AuthControllerDocs {

	@Operation(
		summary = "액세스 토큰 재발급",
		description = "HTTP 요청과 응답 객체를 사용하여 액세스 토큰을 재발급합니다."
	)
	ApiSuccessResponse<Void> reissue(String refreshToken, HttpServletResponse response);

	@Operation(
		summary = "로그아웃",
		description = "사용자의 로그아웃을 처리합니다."
	)
	ApiSuccessResponse<Map<String, Long>> logout(@AuthMember Member member, HttpServletRequest request, HttpServletResponse response);
}
