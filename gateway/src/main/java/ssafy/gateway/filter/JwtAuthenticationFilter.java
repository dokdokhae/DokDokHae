package ssafy.gateway.filter;

import static java.nio.charset.StandardCharsets.UTF_8;
import static org.springframework.http.HttpStatus.UNAUTHORIZED;
import static ssafy.gateway.util.ConstantUtil.AUTHORIZATION_HEADER;
import static ssafy.gateway.util.ConstantUtil.BEARER_PREFIX;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import java.security.Key;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.cloud.gateway.filter.GatewayFilterChain;
import org.springframework.cloud.gateway.filter.GlobalFilter;
import org.springframework.core.Ordered;
import org.springframework.http.server.reactive.ServerHttpRequest;
import org.springframework.stereotype.Component;
import org.springframework.util.AntPathMatcher;
import org.springframework.web.server.ServerWebExchange;
import reactor.core.publisher.Mono;
import ssafy.gateway.exception.BizErrorCode;
import ssafy.gateway.exception.BizException;
import ssafy.gateway.property.JwtProperties;
import ssafy.gateway.validator.JwtTokenValidator;

@Slf4j
@Component
@RequiredArgsConstructor
@EnableConfigurationProperties(JwtProperties.class)
public class JwtAuthenticationFilter implements GlobalFilter, Ordered {

  private final JwtProperties jwtProperties;
  private final JwtTokenValidator jwtTokenValidator;
  private final AntPathMatcher pathMatcher = new AntPathMatcher();

  @Override
  public Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain) {

    if (isWhitelistPath(exchange)) {
      return chain.filter(exchange);
    }

    ServerHttpRequest request = exchange.getRequest();
    String authHeader = request.getHeaders().getFirst(AUTHORIZATION_HEADER);

    if (authHeader == null || !authHeader.startsWith(BEARER_PREFIX)) {
      return Mono.error(new BizException(BizErrorCode.MEMBER_NOT_FOUND));
    }

    String token = jwtTokenValidator.resolveToken(request);

    try {
      Key key = Keys.hmacShaKeyFor(jwtProperties.secret().getBytes(UTF_8));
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

  private boolean isWhitelistPath(ServerWebExchange exchange) {
    String path = exchange.getRequest().getURI().getPath();
    log.info("Request Path: {}", path);
    return jwtProperties.whitelist().stream()
        .anyMatch(pattern -> pathMatcher.match(pattern, path));
  }
}
