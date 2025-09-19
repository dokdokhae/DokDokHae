package ssafy.dokdokhae.member.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import lombok.RequiredArgsConstructor;
import ssafy.dokdokhae.member.domain.Member;
import ssafy.dokdokhae.member.repository.MemberAdapter;

@Service
@RequiredArgsConstructor
public class MemberService {
	private final MemberAdapter memberAdapter;

	@Transactional
	public void initTest(Member member) {
		Member findMember = memberAdapter.findById(member.getId());
		findMember.updateInit();
	}
}

