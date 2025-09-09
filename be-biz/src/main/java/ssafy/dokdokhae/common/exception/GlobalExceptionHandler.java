package ssafy.dokdokhae.common.exception;

import static org.springframework.http.HttpStatus.*;
import static ssafy.dokdokhae.common.exception.BizErrorCode.*;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import lombok.extern.slf4j.Slf4j;
import ssafy.dokdokhae.common.response.ApiErrorResponse;
import ssafy.dokdokhae.common.response.ErrorDetail;

@Slf4j
@RestControllerAdvice
public class GlobalExceptionHandler {

	@ResponseStatus(BAD_REQUEST)
	@ExceptionHandler(MethodArgumentNotValidException.class)
	protected ApiErrorResponse handleMethodArgumentNotValidException(MethodArgumentNotValidException ex) {
		log.error("[{}] {}", ex.getClass().getName(), ex.getMessage());
		List<ErrorDetail> errors = ex.getBindingResult().getFieldErrors().stream()
			.map(fieldError -> new ErrorDetail(fieldError.getField(), fieldError.getDefaultMessage()))
			.toList();

		return ApiErrorResponse.of(INVALID_PARAMETER, errors);
	}

	@ExceptionHandler(value = BizException.class)
	public ResponseEntity<ApiErrorResponse> handleBusinessException(BizException ex) {
		ErrorCode errorCode = ex.getErrorCode();
		log.error("[{}] code={}, message={}", ex.getClass().getName(), errorCode.getCode(), ex.getMessage());
		return ResponseEntity.status(errorCode.getHttpStatus())
			.body(ApiErrorResponse.of(errorCode));
	}

	@ExceptionHandler(value = Exception.class)
	public ResponseEntity<ApiErrorResponse> handleException(Exception ex) {
		log.error("[{}] {}", ex.getClass().getName(), ex.getMessage());
		return ResponseEntity.status(INTERNAL_SERVER_ERROR)
			.body(ApiErrorResponse.of(UNDEFINED_ERROR, ex.getMessage()));
	}
}
