package ssafy.dokdokhae.member.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import ssafy.dokdokhae.member.domain.Member;

public interface MemberRepository extends JpaRepository<Member, Long> {
	Optional<Member> findByOauth2Id(String oauth2Id);
}
