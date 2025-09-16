package ssafy.gateway.filter;


import lombok.extern.slf4j.Slf4j;
import org.springframework.cloud.gateway.filter.GatewayFilter;
import org.springframework.cloud.gateway.filter.factory.AbstractGatewayFilterFactory;
import org.springframework.http.server.reactive.ServerHttpResponse;
import org.springframework.stereotype.Component;
import reactor.core.publisher.Mono;
import ssafy.gateway.filter.GlobalFilter.Config;

@Slf4j
@Component
public class GlobalFilter extends AbstractGatewayFilterFactory<Config> {

  public GlobalFilter() {
    super(Config.class);
  }

  @Override
  public GatewayFilter apply(Config config) {
    return (exchange, chain) -> {
      ServerHttpResponse response = exchange.getResponse();

      return chain.filter(exchange).then(Mono.fromRunnable(() -> {
        if (config.postLogger()) {
          log.info("Gateway global filter : response status code -> {}", response.getStatusCode());
        }
      }));
    };
  }

  public record Config(boolean postLogger) {

  }
}