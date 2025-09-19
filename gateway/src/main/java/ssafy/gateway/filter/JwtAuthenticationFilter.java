package ssafy.gateway.filter;

import static org.springframework.http.HttpStatus.UNAUTHORIZED;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import java.nio.charset.StandardCharsets;
import java.security.Key;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.cloud.gateway.filter.GatewayFilterChain;
import org.springframework.cloud.gateway.filter.GlobalFilter;
import org.springframework.core.Ordered;
import org.springframework.http.server.reactive.ServerHttpRequest;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;
import reactor.core.publisher.Mono;
import ssafy.gateway.exception.BizErrorCode;
import ssafy.gateway.exception.BizException;

@Component
@RequiredArgsConstructor
public class JwtAuthenticationFilter implements GlobalFilter, Ordered {

  @Value("${jwt.secret}")
  private String secret;
  private final String BEARER_PREFIX = "Bearer ";
  private final String AUTHORIZATION_HEADER = "Authorization";
  private final JwtTokenValidator jwtTokenValidator;

  @Override
  public Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain) {

    ServerHttpRequest request = exchange.getRequest();
    String authHeader = request.getHeaders().getFirst(AUTHORIZATION_HEADER);

    if (authHeader == null || !authHeader.startsWith(BEARER_PREFIX)) {
      return Mono.error(new BizException(BizErrorCode.MEMBER_NOT_FOUND));
    }

    String token = jwtTokenValidator.resolveToken(request);

    try {
      Key key = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
      Claims claims = Jwts.parserBuilder()
          .setSigningKey(key)
          .build()
          .parseClaimsJws(token)
          .getBody();

      ServerHttpRequest modifiedRequest = exchange.getRequest().mutate()
          .header(AUTHORIZATION_HEADER, BEARER_PREFIX + token)
          .header("X-User-Id", claims.getSubject())
          .build();

      return chain.filter(exchange.mutate().request(modifiedRequest).build());

    } catch (Exception e) {
      exchange.getResponse().setStatusCode(UNAUTHORIZED);
      return exchange.getResponse().setComplete();
    }
  }

  @Override
  public int getOrder() {
    return -1;
  }
}
