package ssafy.dokdokhae.member.domain;

import static ssafy.dokdokhae.common.exception.BizErrorCode.*;

import java.util.Arrays;

import ssafy.dokdokhae.common.exception.BizException;

public enum Provider {
	KAKAO, NAVER, GOOGLE;

	public static Provider convert(String registrationId) {
		return Arrays.stream(Provider.values())
			.filter(provider -> provider.toString().equals(registrationId.toUpperCase()))
			.findFirst()
			.orElseThrow((() -> new BizException(UNSUPPORTED_PROVIDER)));
	}
}
