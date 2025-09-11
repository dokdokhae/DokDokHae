package ssafy.dokdokhae.auth.controller;

import java.security.Principal;
import java.util.Map;

import org.springframework.web.bind.annotation.CookieValue;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.val;
import ssafy.dokdokhae.auth.service.AuthService;
import ssafy.dokdokhae.common.docs.AuthControllerDocs;
import ssafy.dokdokhae.common.response.ApiSuccessResponse;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/auth")
public class AuthController implements AuthControllerDocs {
	private static final String PREFIX = "Bearer ";
	private static final String HEADER = "Authorization";

	private final AuthService authService;

	@PostMapping("/reissue")
	public ApiSuccessResponse<Void> reissue(@CookieValue(name = "${JWT.REFRESH-COOKIE-KEY}") String refreshToken, HttpServletResponse response) {
		String newAccessToken = authService.reissueToken(refreshToken);
		response.setHeader(HEADER, PREFIX + newAccessToken);
		return ApiSuccessResponse.of();
	}

	@PostMapping("/logout")
	public ApiSuccessResponse<Map<String, Long>> logout(Principal principal) {
		val memberId = Long.parseLong(principal.getName());
		authService.logout(memberId);
		return ApiSuccessResponse.of();
	}
}
