package ssafy.dokdokhae.common.security.oauth2.service;

import java.util.Map;

import org.springframework.security.oauth2.client.userinfo.DefaultOAuth2UserService;
import org.springframework.security.oauth2.client.userinfo.OAuth2UserRequest;
import org.springframework.security.oauth2.core.OAuth2AuthenticationException;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.stereotype.Service;

import lombok.RequiredArgsConstructor;
import ssafy.dokdokhae.common.security.oauth2.AccountContext;
import ssafy.dokdokhae.common.security.oauth2.model.OAuth2UserInfo;
import ssafy.dokdokhae.member.domain.Member;

@Service
@RequiredArgsConstructor
public class CustomOAuth2UserService extends DefaultOAuth2UserService {
	private final OAuth2CustomerRegistrationService oAuth2CustomerRegistrationService;

	@Override
	public OAuth2User loadUser(OAuth2UserRequest userRequest) throws OAuth2AuthenticationException {
		OAuth2User oAuth2User = super.loadUser(userRequest);

		String registrationId = userRequest.getClientRegistration().getRegistrationId();
		OAuth2UserInfo oAuth2UserInfo = OAuth2UserInfo.of(registrationId, oAuth2User.getAttributes());

		Member member = oAuth2CustomerRegistrationService.registerMember(oAuth2UserInfo);

		return AccountContext.ofOAuth2(member.getId(), member.getOauth2Id(), oAuth2User.getAttributes());
	}
}
