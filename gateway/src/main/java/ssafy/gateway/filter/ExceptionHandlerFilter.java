package ssafy.gateway.filter;

import static java.nio.charset.StandardCharsets.UTF_8;
import static org.springframework.http.HttpStatus.UNAUTHORIZED;
import static org.springframework.http.MediaType.APPLICATION_JSON;
import static ssafy.gateway.exception.BizErrorCode.MEMBER_NOT_FOUND;

import com.fasterxml.jackson.databind.ObjectMapper;
import java.util.HashMap;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import org.springframework.cloud.gateway.filter.GatewayFilterChain;
import org.springframework.cloud.gateway.filter.GlobalFilter;
import org.springframework.core.Ordered;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;
import reactor.core.publisher.Mono;

@Component
@RequiredArgsConstructor
public class ExceptionHandlerFilter implements GlobalFilter, Ordered {

  private final ObjectMapper objectMapper;

  @Override
  public Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain) {
    return chain.filter(exchange).onErrorResume(e -> {
      Map<String, Object> errorResponse = new HashMap<>();
      errorResponse.put("httpStatus", MEMBER_NOT_FOUND.getHttpStatus());
      errorResponse.put("code", MEMBER_NOT_FOUND.getCode());
      errorResponse.put("message", MEMBER_NOT_FOUND.getMessage());

      byte[] bytes;
      try {
        bytes = objectMapper.writeValueAsString(errorResponse).getBytes(UTF_8);
      } catch (Exception ex) {
        bytes = "{\"error\":\"Unknown Error\"}".getBytes(UTF_8);
      }

      exchange.getResponse().setStatusCode(UNAUTHORIZED);
      exchange.getResponse().getHeaders().setContentType(APPLICATION_JSON);
      return exchange.getResponse().writeWith(Mono.just(exchange.getResponse().bufferFactory().wrap(bytes)));
    });
  }

  @Override
  public int getOrder() {
    return -2;
  }
}