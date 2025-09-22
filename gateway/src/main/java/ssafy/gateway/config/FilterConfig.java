package ssafy.gateway.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.cloud.gateway.route.RouteLocator;
import org.springframework.cloud.gateway.route.builder.RouteLocatorBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class FilterConfig {

  @Value("${server.host}")
  private String SERVER_HOST;

  @Bean
  public RouteLocator gatewayRoutes(RouteLocatorBuilder builder) {
    return builder.routes()
        .route("biz-api", r -> r.path("/api/biz/v1/**")
            .filters(f -> f.addResponseHeader("X-Biz-Version", "v1"))
            .uri("http://be-biz:8080"))
        .route("ai-api", r -> r.path("/api/ai/v1/**")
            .filters(f -> f.addResponseHeader("X-Ai-Version", "v1"))
            .uri("http://be-ai:8000"))
        .build();
  }
}
