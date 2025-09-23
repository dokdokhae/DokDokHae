package ssafy.dokdokhae.common.exception;

import static org.springframework.http.HttpStatus.*;
import static org.springframework.http.HttpStatus.BAD_REQUEST;
import static org.springframework.http.HttpStatus.INTERNAL_SERVER_ERROR;
import static org.springframework.http.HttpStatus.UNAUTHORIZED;

import org.springframework.http.HttpStatus;

import lombok.RequiredArgsConstructor;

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
  MEMBER_NOT_FOUND(NOT_FOUND, "B001", "회원을 찾을 수 없습니다."),
  MEMBER_INIT_CONFLICT(CONFLICT, "B002", "이미 테스트를 진행한 회원입니다"),

  /**
   * 기사(C000)
   */
  ARTICLE_NOT_FOUND(NOT_FOUND, "C001", "뉴스 기사를 찾을 수 없습니다"),
  ARTICLE_ALREADY_LIKED(CONFLICT, "C002", "이미 좋아요를 누른 뉴스 기사입니다."),
  ARTICLE_LIKE_NOT_FOUND(NOT_FOUND, "C003", "좋아요를 누르지 않은 뉴스 기사입니다."),

  SENTENCE_NOT_FOUND(BAD_REQUEST, "C004", "해당 뉴스 기사에 없는 문장입니다."),
  SENTENCE_ALREADY_BOOKMARK(CONFLICT, "C005", "이미 좋아요를 누른 문장입니다."),
  SENTENCE_BOOKMARK_NOT_FOUND(NOT_FOUND, "C006", "즐겨찾기를 누르지 않는 문장입니다."),

  WORD_BOOKMARK_NOT_FOUND(NOT_FOUND, "C007", "즐겨찾기를 누르지 않은 단어입니다."),
  WORD_BOOKMARK_ALREADY_BOOKMARK(CONFLICT, "C008", "해당 기사에서 이미 즐겨찾기를 누른 단어입니다."),
  EVALUATION_NOT_FOUND(NOT_FOUND, "C009", "읽은 뉴스 기사가 아닙니다."),

  /**
   * ETC(Z000)
   */
  INVALID_PARAMETER(BAD_REQUEST, "Z001", "잘못된 파라미터가 포함되었습니다."),
  ARGUMENT_TYPE_MISMATCH(BAD_REQUEST, "Z002", "파라미터의 타입이 잘못되었습니다"),
  UNDEFINED_ERROR(INTERNAL_SERVER_ERROR, "Z003", "정의되지 않은 에러입니다."),
  SERIALIZATION_ERROR(INTERNAL_SERVER_ERROR, "Z004", "AuthToken을 JSON으로 직렬화하는데 실패했습니다."),
  DESERIALIZATION_ERROR(INTERNAL_SERVER_ERROR, "Z005", "JSON을 AuthToken으로 역직렬화하는데 실패했습니다."),
  CACHE_DESERIALIZATION_ERROR(INTERNAL_SERVER_ERROR, "Z006", "Cache 응답값을 역직렬화하는데 실패했습니다."),
  GMS_DESERIALIZATION_ERROR(INTERNAL_SERVER_ERROR, "Z007", "GMS API 응답값을 역직렬화하는데 실패했습니다.");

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
