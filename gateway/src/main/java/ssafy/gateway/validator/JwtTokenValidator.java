package ssafy.gateway.validator;

import static ssafy.gateway.exception.BizErrorCode.TOKEN_EXPIRED;
import static ssafy.gateway.exception.BizErrorCode.TOKEN_INVALID;
import static ssafy.gateway.exception.BizErrorCode.TOKEN_UNSUPPORTED;
import static ssafy.gateway.exception.BizErrorCode.TOKEN_WRONG;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.ExpiredJwtException;
import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.MalformedJwtException;
import io.jsonwebtoken.UnsupportedJwtException;
import java.util.Base64;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.server.reactive.ServerHttpRequest;
import org.springframework.stereotype.Component;


@Component
public class JwtTokenValidator {

  private final String SECRET_KEY;
  private final String BEARER_PREFIX = "Bearer ";
  private final String AUTHORIZATION_HEADER = "Authorization";

  @Autowired
  public JwtTokenValidator(@Value("${JWT.SECRET}") String secretKey) {
    this.SECRET_KEY = Base64.getEncoder().encodeToString(secretKey.getBytes());
  }

  public String resolveToken(ServerHttpRequest request) {
    String authHeader = request.getHeaders().getFirst(AUTHORIZATION_HEADER);

    if (authHeader != null && authHeader.startsWith(BEARER_PREFIX)) {
      return authHeader.substring(7);
    }
    return null;
  }

  private Claims parseClaims(String token) throws JwtException {
    return Jwts
        .parserBuilder()
        .setSigningKey(SECRET_KEY)
        .build()
        .parseClaimsJws(token)
        .getBody();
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
