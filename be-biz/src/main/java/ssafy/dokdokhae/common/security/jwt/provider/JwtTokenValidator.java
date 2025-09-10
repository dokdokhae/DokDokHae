package ssafy.dokdokhae.common.security.jwt.provider;

import static org.springframework.http.HttpHeaders.*;
import static org.springframework.security.oauth2.core.OAuth2AccessToken.TokenType.*;
import static ssafy.dokdokhae.common.exception.BizErrorCode.*;

import java.util.Base64;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.oauth2.jwt.JwtException;
import org.springframework.stereotype.Component;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.ExpiredJwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.MalformedJwtException;
import io.jsonwebtoken.UnsupportedJwtException;
import io.micrometer.common.util.StringUtils;
import jakarta.servlet.http.HttpServletRequest;
import ssafy.dokdokhae.common.security.oauth2.AccountContext;

@Component
public class JwtTokenValidator {
	private final String SECRET_KEY;

	@Autowired
	public JwtTokenValidator(@Value("${JWT.SECRET}") String secretKey) {
		this.SECRET_KEY = Base64.getEncoder().encodeToString(secretKey.getBytes());
	}

	public String resolveToken(HttpServletRequest request) {
		String authHeader = request.getHeader(AUTHORIZATION);

		final String bearerPrefix = BEARER.getValue() + " ";
		if (authHeader != null && authHeader.startsWith(bearerPrefix)) {
			return authHeader.substring(7);
		}
		return null;
	}

	public Authentication getAuthentication(String token) throws JwtException {
		if(StringUtils.isBlank(token)){
			return null;
		}

		Claims claims = parseClaims(token);

		Long memberId = claims.get("memberId", Long.class);
		List<SimpleGrantedAuthority> authorities = getAuthorities(claims);

		AccountContext principal = AccountContext.of(memberId, authorities);

		return new UsernamePasswordAuthenticationToken(principal, token, authorities);
	}

	private Claims parseClaims(String token) throws JwtException {
		return Jwts
			.parserBuilder()
			.setSigningKey(SECRET_KEY)
			.build()
			.parseClaimsJws(token)
			.getBody();
	}

	private List<SimpleGrantedAuthority> getAuthorities(Claims claims) {
		List<String> authoritiesClaim = (List<String>)claims.get("authorities");
		return authoritiesClaim.stream()
			.map(SimpleGrantedAuthority::new)
			.collect(Collectors.toList());
	}

	public boolean validateToken(String token) {
		try {
			Jwts.parserBuilder().setSigningKey(SECRET_KEY).build().parseClaimsJws(token);
			return true;
		} catch (io.jsonwebtoken.security.SecurityException | MalformedJwtException e) {
			throw new JwtException(TOKEN_INVALID.getMessage());
		} catch (ExpiredJwtException e) {
			throw new JwtException(TOKEN_EXPIRED.getMessage());
		} catch (UnsupportedJwtException e) {
			throw new JwtException(TOKEN_UNSUPPORTED.getMessage());
		} catch (IllegalArgumentException e) {
			throw new JwtException(TOKEN_WRONG.getMessage());
		}
	}
}
