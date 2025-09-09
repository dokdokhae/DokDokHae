package ssafy.dokdokhae.common.security.oauth2.service;

import java.util.Optional;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import lombok.RequiredArgsConstructor;
import ssafy.dokdokhae.common.security.oauth2.model.OAuth2UserInfo;
import ssafy.dokdokhae.member.domain.Member;
import ssafy.dokdokhae.member.repository.MemberRepository;

@Service
@RequiredArgsConstructor
public class OAuth2CustomerRegistrationService {
	private final MemberRepository memberRepository;

	@Transactional
	public Member registerMember(OAuth2UserInfo oAuth2UserInfo) {
		return memberRepository.findByOauth2Id(oAuth2UserInfo.oauth2Id())
			.orElseGet(() -> {
				Member newMember = oAuth2UserInfo.toEntity();
				return memberRepository.save(newMember);
			});
	}
}
