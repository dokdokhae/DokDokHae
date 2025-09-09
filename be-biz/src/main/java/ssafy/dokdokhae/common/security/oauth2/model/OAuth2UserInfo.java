package ssafy.dokdokhae.common.security.oauth2.model;

import static ssafy.dokdokhae.common.exception.BizErrorCode.*;
import static ssafy.dokdokhae.member.domain.Provider.*;

import java.util.Map;
import java.util.Objects;

import lombok.Builder;
import ssafy.dokdokhae.member.domain.Member;
import ssafy.dokdokhae.member.domain.Provider;

@Builder
public record OAuth2UserInfo(
	String oauth2Id,
	String email,
	Provider provider
) {

	public static OAuth2UserInfo of(String registrationId, Map<String, Object> attributes) {
		Provider provider = Provider.convert(registrationId);
		return switch (provider) {
			case KAKAO -> ofKakao(attributes);
			case NAVER -> ofNaver(attributes);
			case GOOGLE -> ofGoogle(attributes);
		};
	}

	private static OAuth2UserInfo ofKakao(Map<String, Object> attributes) {
		Map<String,Object> account = (Map<String,Object>) attributes.get("kakao_account");
		String oauth2Id = Objects.toString(attributes.get("id"));
		String email = account != null ? Objects.toString(account.get("email"), null) : null;

		return OAuth2UserInfo.builder()
			.oauth2Id(oauth2Id)
			.email(email)
			.provider(KAKAO)
			.build();
	}

	private static OAuth2UserInfo ofNaver(Map<String, Object> attributes) {
		Map<String, Object> response = (Map<String, Object>)attributes.get("response");
		String oauth2Id = Objects.toString(response.get("id"));
		String email    = Objects.toString(response.get("email"), null);
		return OAuth2UserInfo.builder()
			.oauth2Id(oauth2Id)
			.email(email)
			.provider(NAVER)
			.build();
	}

	private static OAuth2UserInfo ofGoogle(Map<String, Object> attributes) {
		String oauth2Id = Objects.toString(attributes.get("sub"));
		return OAuth2UserInfo.builder()
			.oauth2Id(oauth2Id)
			.provider(GOOGLE)
			.build();
	}

	public Member toEntity() {
		return Member.builder()
			.oauth2Id(oauth2Id)
			.provider(provider)
			.build();
	}

}
