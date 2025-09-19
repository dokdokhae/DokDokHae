package ssafy.gateway.exception;

import static org.springframework.http.HttpStatus.BAD_REQUEST;
import static org.springframework.http.HttpStatus.NOT_FOUND;
import static org.springframework.http.HttpStatus.UNAUTHORIZED;

import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;

@RequiredArgsConstructor
public enum BizErrorCode implements ErrorCode {
  /**
   * 소셜 로그인(A000)
   */
  UNSUPPORTED_PROVIDER(BAD_REQUEST, "A001", "지원하지 않는 소셜입니다."),
  TOKEN_INVALID(UNAUTHORIZED, "A001", "유효하지 않은 토큰입니다."),
  TOKEN_EXPIRED(UNAUTHORIZED, "A002", "만료된 토큰입니다."),
  TOKEN_UNSUPPORTED(UNAUTHORIZED, "A003", "지원되지 않는 토큰입니다."),
  TOKEN_WRONG(UNAUTHORIZED, "A004", "잘못된 토큰 서명입니다."),
  TOKEN_NOT_MATCHED(UNAUTHORIZED, "A005", "토큰이 일치하지 않습니다."),
  REFRESH_TOKEN_NOT_EXIST_IN_COOKIE(UNAUTHORIZED, "A006", "쿠키에 Refresh 토큰이 없습니다. 재로그인해주세요."),
  REFRESH_TOKEN_EXPIRED(UNAUTHORIZED, "A007", "만료된 Refresh 토큰 입니다. 재로그인해주세요."),
  ROLE_INVALID(BAD_REQUEST, "A008", "잘못된 역할 값입니다"),

  /**
   * 회원(B000)
   */
  MEMBER_NOT_FOUND(NOT_FOUND, "B001", "회원을 찾을 수 없습니다.");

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
