package ssafy.dokdokhae.common.exception;

import lombok.Getter;

@Getter
public class BizException extends RuntimeException {

	private final ErrorCode errorCode;

	public BizException(ErrorCode errorCode) {
		super(errorCode.getMessage());
		this.errorCode = errorCode;
	}

	public BizException(String message, ErrorCode errorCode) {
		super(message + " : " + errorCode.getMessage());
		this.errorCode = errorCode;
	}

	public BizException(ErrorCode errorCode, Throwable cause) {
		super(errorCode.getMessage(), cause);
		this.errorCode = errorCode;
	}

	public BizException(String message, ErrorCode errorCode, Throwable cause) {
		super(message + " : " + errorCode.getMessage(), cause);
		this.errorCode = errorCode;
	}
}
