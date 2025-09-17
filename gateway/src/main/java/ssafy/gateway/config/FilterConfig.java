package ssafy.gateway.config;

import org.springframework.cloud.gateway.route.RouteLocator;
import org.springframework.cloud.gateway.route.builder.RouteLocatorBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class FilterConfig {

  @Bean
  public RouteLocator gatewayRoutes(RouteLocatorBuilder builder) {
      return builder.routes()
          .route("biz-api", r -> r.path("/api/biz/v1/**")
              .filters(f -> f.addResponseHeader("X-Biz-Version", "v1"))
              .uri("http://localhost:8081"))
          .build();
  }
}
