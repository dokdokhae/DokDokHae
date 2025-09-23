package ssafy.gateway.config;

import lombok.extern.slf4j.Slf4j;
import org.springframework.cloud.gateway.route.RouteLocator;
import org.springframework.cloud.gateway.route.builder.RouteLocatorBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Slf4j
@Configuration
public class FilterConfig {

  @Bean
  public RouteLocator gatewayRoutes(RouteLocatorBuilder builder) {
    // path log 찍기
    log.info("Gateway route setting: {}", builder.routes().toString());
    return builder.routes()
        .route("biz-api", r -> r.path("/api/biz/v1/**")
            .filters(f -> f.addResponseHeader("X-Biz-Version", "v1"))
            .uri("http://be-biz:8080"))
        .route("ai-api", r -> r.path("/api/ai/v1/**")
            .filters(f -> f.addResponseHeader("X-Ai-Version", "v1"))
            .uri("http://be-ai:8000"))
        .route("oauth2", r -> r.path("/oauth2/**", "/login/oauth2/**")
            .uri("http://be-biz:8080"))
        .build();
  }
}
