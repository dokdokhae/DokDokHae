package ssafy.dokdokhae.member.domain;

import static jakarta.persistence.EnumType.*;
import static jakarta.persistence.GenerationType.*;
import static ssafy.dokdokhae.common.exception.BizErrorCode.*;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import ssafy.dokdokhae.common.domain.BaseEntity;
import ssafy.dokdokhae.common.exception.BizException;

@Entity
@Table(name = "MEMBER")
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Getter
public class Member extends BaseEntity {
	@Id
	@GeneratedValue(strategy = IDENTITY)
	@Column(name = "member_id")
	Long id;

	private String name;

	private String oauth2Id;

	@Enumerated(STRING)
	private Provider provider;

	private boolean isInit;

	public void updateInit() {
		if (this.isInit) {
			throw new BizException(MEMBER_INIT_CONFLICT);
		}
		this.isInit = true;
	}

}
