package ssafy.dokdokhae.common.security.oauth2.model;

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
	String name,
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
		String email = Objects.toString(account.get("email"), null);

		Map<String, Object> profile = (Map<String, Object>) account.get("profile");
		String name = Objects.toString(profile.get("nickname"), null);

		return OAuth2UserInfo.builder()
			.oauth2Id(oauth2Id)
			.email(email)
			.name(name)
			.provider(KAKAO)
			.build();
	}

	private static OAuth2UserInfo ofNaver(Map<String, Object> attributes) {
		Map<String, Object> response = (Map<String, Object>)attributes.get("response");
		String oauth2Id = Objects.toString(response.get("id"));
		String email = Objects.toString(response.get("email"), null);
		String name = Objects.toString(response.get("nickname"), null);

		return OAuth2UserInfo.builder()
			.oauth2Id(oauth2Id)
			.email(email)
			.name(name)
			.provider(NAVER)
			.build();
	}

	private static OAuth2UserInfo ofGoogle(Map<String, Object> attributes) {
		String oauth2Id = Objects.toString(attributes.get("sub"));
		String name = Objects.toString(attributes.get("nickname"), null);

		return OAuth2UserInfo.builder()
			.oauth2Id(oauth2Id)
			.provider(GOOGLE)
			.name(name)
			.build();
	}

	public Member toEntity() {
		return Member.builder()
			.oauth2Id(oauth2Id)
			.provider(provider)
			.name(name)
			.build();
	}

}
