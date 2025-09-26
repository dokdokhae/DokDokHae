package ssafy.gateway.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.web.server.ServerHttpSecurity;
import org.springframework.security.web.server.SecurityWebFilterChain;

@Configuration
public class SecurityConfig {

  @Bean
  public SecurityWebFilterChain securityWebFilterChain(ServerHttpSecurity http) {

    http
        .httpBasic(ServerHttpSecurity.HttpBasicSpec::disable)
        .formLogin(ServerHttpSecurity.FormLoginSpec::disable)
        .csrf(ServerHttpSecurity.CsrfSpec::disable)
        .cors(ServerHttpSecurity.CorsSpec::disable);

    http.authorizeExchange(exchanges -> exchanges
        .pathMatchers("/actuator/**").permitAll()
        .pathMatchers("/oauth2/**").permitAll()
        .pathMatchers("/api/biz/**").permitAll()
        .pathMatchers("/api/ai/**").permitAll()
        .pathMatchers("/login/oauth2/**").permitAll()
        .anyExchange().authenticated()
    );

    return http.build();
  }
}
