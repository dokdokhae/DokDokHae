package ssafy.dokdokhae.common.exception;

import static org.springframework.http.HttpStatus.*;

import org.springframework.http.HttpStatus;

import lombok.RequiredArgsConstructor;

@RequiredArgsConstructor
public enum BizErrorCode implements ErrorCode {
	/**
	 * 소셜 로그인(A000)
	 */
	UNSUPPORTED_PROVIDER(BAD_REQUEST, "A001", "지원하지 않는 소셜입니다."),


	/**
	 * ETC(Z000)
	 */
	INVALID_PARAMETER(BAD_REQUEST, "Z001", "잘못된 파라미터가 포함되었습니다."),
	ARGUMENT_TYPE_MISMATCH(BAD_REQUEST, "Z002", "파라미터의 타입이 잘못되었습니다"),
	UNDEFINED_ERROR(INTERNAL_SERVER_ERROR, "Z003", "정의되지 않은 에러입니다.");

	private final HttpStatus httpStatus;
	private final String code;
	private final String message;

	@Override
	public String getCode() {
		return code;
	}

	@Override
	public String getMessage() {
		return message;
	}

	@Override
	public HttpStatus getHttpStatus() {
		return httpStatus;
	}
}
