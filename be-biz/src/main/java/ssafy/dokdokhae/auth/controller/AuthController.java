package ssafy.dokdokhae.auth.controller;

import java.security.Principal;
import java.util.Map;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.CookieValue;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import ssafy.dokdokhae.auth.service.AuthService;
import ssafy.dokdokhae.common.docs.AuthControllerDocs;
import ssafy.dokdokhae.common.response.ApiSuccessResponse;
import ssafy.dokdokhae.common.security.annotation.AuthMember;
import ssafy.dokdokhae.common.util.CookieUtil;
import ssafy.dokdokhae.member.domain.Member;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/auth")
public class AuthController implements AuthControllerDocs {
	private static final String REFRESH_COOKIE_KEY_PROPERTY = "${JWT.REFRESH-COOKIE-KEY}";
	private static final String PREFIX = "Bearer ";
	private static final String HEADER = "Authorization";

	@Value(REFRESH_COOKIE_KEY_PROPERTY)
	private String refreshCookieKey;

	private final AuthService authService;

	@PostMapping("/reissue")
	public ApiSuccessResponse<Void> reissue(@CookieValue(name = REFRESH_COOKIE_KEY_PROPERTY) String refreshToken, HttpServletResponse response) {
		String newAccessToken = authService.reissueToken(refreshToken);
		response.setHeader(HEADER, PREFIX + newAccessToken);
		return ApiSuccessResponse.of();
	}

	@PostMapping("/logout")
	public ApiSuccessResponse<Map<String, Long>> logout(@AuthMember Member member, HttpServletRequest request, HttpServletResponse response) {
		authService.logout(member);
		CookieUtil.deleteCookie(request, response, refreshCookieKey);
		response.setHeader(HEADER, "");
		return ApiSuccessResponse.of();
	}
}
