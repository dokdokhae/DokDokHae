package ssafy.dokdokhae.common.config;

import static org.springframework.http.HttpHeaders.*;
import static org.springframework.security.config.http.SessionCreationPolicy.*;

import java.util.List;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import lombok.RequiredArgsConstructor;
import ssafy.dokdokhae.common.security.jwt.filter.JwtAuthenticationFilter;
import ssafy.dokdokhae.common.security.oauth2.cookie.CookieOAuth2AuthorizationRequestRepository;
import ssafy.dokdokhae.common.security.oauth2.handler.CustomAccessDeniedHandler;
import ssafy.dokdokhae.common.security.oauth2.handler.CustomAuthenticationEntryPoint;
import ssafy.dokdokhae.common.security.oauth2.handler.Oauth2AuthenticationFailureHandler;
import ssafy.dokdokhae.common.security.oauth2.handler.Oauth2AuthenticationSuccessHandler;
import ssafy.dokdokhae.common.security.oauth2.service.CustomOAuth2UserService;

@Configuration
@EnableWebSecurity
@RequiredArgsConstructor
public class SecurityConfig {
	private static final String[] HEALTH_CHECK = {"/api/check"};
	private static final String[] AUTH = {
		"/oauth2/authorization/**",
		"/login/oauth2/code/*",
		"/api/biz/v1/token/**",
		"/api/biz/v1/auth/**",
		"/swagger-ui/**",
		"/v3/api-docs/**",
	};

	private final CustomOAuth2UserService oauth2UserService;
	private final CookieOAuth2AuthorizationRequestRepository cookieOAuth2AuthorizationRequestRepository;
	private final Oauth2AuthenticationSuccessHandler oauth2AuthenticationSuccessHandler;
	private final Oauth2AuthenticationFailureHandler oauth2AuthenticationFailureHandler;
	private final JwtAuthenticationFilter jwtAuthenticationFilter;
	private final CustomAccessDeniedHandler customAccessDeniedHandler;
	private final CustomAuthenticationEntryPoint customAuthenticationEntryPoint;

	@Bean
	public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
		http
			.cors(cors -> cors.configurationSource(corsConfigurationSource()))
			.csrf(AbstractHttpConfigurer::disable)
			.formLogin(AbstractHttpConfigurer::disable)
			.httpBasic(AbstractHttpConfigurer::disable)
			.sessionManagement(session -> session.sessionCreationPolicy(STATELESS))

			.exceptionHandling(exceptions -> exceptions
				.authenticationEntryPoint(customAuthenticationEntryPoint)
				.accessDeniedHandler(customAccessDeniedHandler)
			)

			.authorizeHttpRequests(authorize -> authorize
				.requestMatchers(HEALTH_CHECK).permitAll()
				.requestMatchers(AUTH).permitAll()
				.anyRequest().authenticated()
			)

			.oauth2Login(oauth2 -> oauth2
				.authorizationEndpoint(authorization -> authorization
					.baseUri("/oauth2/authorization")
					.authorizationRequestRepository(cookieOAuth2AuthorizationRequestRepository))
				.redirectionEndpoint(redirection -> redirection
					.baseUri("/login/oauth2/code/*"))
				.userInfoEndpoint(userInfo -> userInfo
					.userService(oauth2UserService))
				.successHandler(oauth2AuthenticationSuccessHandler)
				.failureHandler(oauth2AuthenticationFailureHandler))

			.addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class);

		return http.build();
	}

	@Bean
	CorsConfigurationSource corsConfigurationSource() {
		CorsConfiguration config = new CorsConfiguration();
		config.setAllowedOrigins(List.of("http://localhost:5173", "https://localhost:5173", "https://j13a104.p.ssafy.io"));
		config.setAllowedMethods(List.of("*"));
		config.setAllowedHeaders(List.of(AUTHORIZATION, SET_COOKIE, CONTENT_TYPE));
		config.setExposedHeaders(List.of(AUTHORIZATION, SET_COOKIE));
		config.setAllowCredentials(true);
		config.setMaxAge(3600L);

		UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
		source.registerCorsConfiguration("/**", config);
		return source;
	}
}
