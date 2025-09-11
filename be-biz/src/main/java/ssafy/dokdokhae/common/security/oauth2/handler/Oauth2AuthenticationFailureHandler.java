package ssafy.dokdokhae.common.security.oauth2.handler;

import static ssafy.dokdokhae.common.security.oauth2.cookie.CookieOAuth2AuthorizationRequestRepository.*;

import java.io.IOException;

import org.springframework.security.core.AuthenticationException;
import org.springframework.security.web.authentication.SimpleUrlAuthenticationFailureHandler;
import org.springframework.stereotype.Component;
import org.springframework.web.util.UriComponentsBuilder;

import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import ssafy.dokdokhae.common.exception.BizErrorCode;
import ssafy.dokdokhae.common.security.oauth2.cookie.CookieOAuth2AuthorizationRequestRepository;
import ssafy.dokdokhae.common.util.CookieUtil;

@Slf4j
@Component
@RequiredArgsConstructor
public class Oauth2AuthenticationFailureHandler extends SimpleUrlAuthenticationFailureHandler {
	private final CookieOAuth2AuthorizationRequestRepository cookieAuthorizationRequestRepository;

	@Override
	public void onAuthenticationFailure(HttpServletRequest request, HttpServletResponse response,
		AuthenticationException exception) throws IOException {
		String targetUrl = CookieUtil.getCookie(request, REDIRECT_URI_PARAM_COOKIE_NAME)
			.map(Cookie::getValue)
			.orElse(("/"));

		targetUrl = UriComponentsBuilder.fromUriString(targetUrl)
			.queryParam("error", exception.getLocalizedMessage())
			.build().encode().toUriString();

		String errorMessage = exception.getMessage();

		try {
			BizErrorCode errorCode = BizErrorCode.valueOf(errorMessage);
			log.error("[{}] code={}, message={}", exception.getClass().getName(), errorCode.getCode(), errorCode.getMessage());
		} catch (Exception e) {
			log.error("[{}] {}", exception.getClass().getName(), errorMessage);
		}

		cookieAuthorizationRequestRepository.removeAuthorizationRequest(request, response);
		getRedirectStrategy().sendRedirect(request, response, targetUrl);
	}
}
