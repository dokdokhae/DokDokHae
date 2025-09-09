package ssafy.dokdokhae.common.security.oauth2;

import static ssafy.dokdokhae.common.exception.BizErrorCode.*;

import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.util.StringUtils;

import ssafy.dokdokhae.common.exception.BizException;

public enum Role {
	USER;

	public static Role from(String role) {
		if (!StringUtils.hasText(role)) {
			throw new BizException(ROLE_INVALID);
		}

		String normalizedRole = role.trim().toUpperCase();
		try {
			return Role.valueOf(normalizedRole);
		} catch (IllegalArgumentException e) {
			throw new BizException(ROLE_INVALID);
		}
	}

	public static String toAuthority(Role role) {
		if (role == null) {
			throw new BadCredentialsException(ROLE_INVALID.name());
		}
		return "ROLE_" + role.name();
	}
}
