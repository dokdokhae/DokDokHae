package ssafy.gateway.exception;

import org.springframework.http.HttpStatus;

public interface ErrorCode {
	String getCode();
	String getMessage();
	HttpStatus getHttpStatus();
}
