package ssafy.dokdokhae.common.security.oauth2.handler;

import static ssafy.dokdokhae.common.security.jwt.token.AuthTokenType.REFRESH;
import static ssafy.dokdokhae.common.security.oauth2.cookie.CookieOAuth2AuthorizationRequestRepository.REDIRECT_URI_PARAM_COOKIE_NAME;

import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.util.Optional;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.Authentication;
import org.springframework.security.web.authentication.SimpleUrlAuthenticationSuccessHandler;
import org.springframework.stereotype.Component;
import org.springframework.web.util.UriComponentsBuilder;
import ssafy.dokdokhae.common.security.jwt.provider.JwtTokenCreator;
import ssafy.dokdokhae.common.security.jwt.token.AuthToken;
import ssafy.dokdokhae.common.security.oauth2.AccountContext;
import ssafy.dokdokhae.common.security.oauth2.cookie.CookieOAuth2AuthorizationRequestRepository;
import ssafy.dokdokhae.common.util.CookieUtil;
import ssafy.dokdokhae.member.repository.MemberTokenRepository;

@Slf4j
@Component
@RequiredArgsConstructor
public class Oauth2AuthenticationSuccessHandler extends SimpleUrlAuthenticationSuccessHandler {

  private final MemberTokenRepository authTokenRepository;
  private final CookieOAuth2AuthorizationRequestRepository cookieAuthorizationRequestRepository;
  private final JwtTokenCreator jwtTokenCreator;

  @Value("${JWT.REFRESH-COOKIE-KEY}")
  private String refreshCookieKey;

  @Override
  public void onAuthenticationSuccess(HttpServletRequest request, HttpServletResponse response, Authentication authentication)
      throws IOException {
    String targetUrl = determineTargetUrl(request, response, authentication);
    if (response.isCommitted()) {
      return;
    }

    log.info("OAuth2 Authentication Success");
    setRefreshTokenCookie(authentication, response);
    clearAuthenticationAttributes(request, response);
    getRedirectStrategy().sendRedirect(request, response, targetUrl);
  }

  protected String determineTargetUrl(HttpServletRequest request, HttpServletResponse response,
      Authentication authentication) {
    Optional<String> redirectUri = CookieUtil.getCookie(request, REDIRECT_URI_PARAM_COOKIE_NAME)
        .map(Cookie::getValue);
    String targetUrl = redirectUri.orElse(getDefaultTargetUrl());

    log.info("Redirect URI: {}", targetUrl);
    return UriComponentsBuilder.fromUriString(targetUrl)
        .build().toUriString();
  }

  private void setRefreshTokenCookie(Authentication authentication, HttpServletResponse response) {
    AccountContext accountContext = (AccountContext) authentication.getPrincipal();
    AuthToken refreshToken = jwtTokenCreator.createToken(authentication, REFRESH);
    authTokenRepository.saveToken(refreshToken, accountContext.getRole());
    int maxAge = Math.toIntExact(refreshToken.expiresIn() / 1000);
    CookieUtil.addCookie(response, refreshCookieKey, refreshToken.token(), maxAge);
  }

  protected void clearAuthenticationAttributes(HttpServletRequest request, HttpServletResponse response) {
    super.clearAuthenticationAttributes(request);
    cookieAuthorizationRequestRepository.removeAuthorizationRequestCookies(request, response);
  }
}
