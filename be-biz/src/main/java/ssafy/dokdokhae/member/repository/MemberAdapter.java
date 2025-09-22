package ssafy.dokdokhae.member.repository;

import static ssafy.dokdokhae.common.exception.BizErrorCode.*;

import org.springframework.stereotype.Repository;

import lombok.RequiredArgsConstructor;
import ssafy.dokdokhae.common.exception.BizException;
import ssafy.dokdokhae.member.domain.Member;

@Repository
@RequiredArgsConstructor
public class MemberAdapter {
	private final MemberRepository memberRepository;

	public Member findById(Long memberId) {
		return memberRepository.findById(memberId)
			.orElseThrow(() -> new BizException(MEMBER_NOT_FOUND));
	}
}
