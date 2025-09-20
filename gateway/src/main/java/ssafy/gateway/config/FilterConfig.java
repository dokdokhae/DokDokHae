package ssafy.gateway.config;

import static java.lang.String.format;
import static ssafy.gateway.util.ConstantUtil.AI_SERVER_PORT;
import static ssafy.gateway.util.ConstantUtil.BIZ_SERVER_PORT;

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
            .uri(format("%s:%s", SERVER_HOST, BIZ_SERVER_PORT)))

        .route("ai-api", r -> r.path("/api/ai/v1/**")
            .filters(f -> f.addResponseHeader("X-Ai-Version", "v1"))
            .uri(format("%s:%s", SERVER_HOST, AI_SERVER_PORT)))
        .build();
  }

}
