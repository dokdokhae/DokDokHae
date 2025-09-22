package ssafy.gateway.util;

import static lombok.AccessLevel.PRIVATE;

import lombok.NoArgsConstructor;

@NoArgsConstructor(access = PRIVATE)
public class ConstantUtil {

  // SERVER PORT
  public static final String BIZ_SERVER_PORT = "8081";
  public static final String AI_SERVER_PORT = "8082";

  // AUTH HEADER
  public static final String BEARER_PREFIX = "Bearer ";
  public static final String AUTHORIZATION_HEADER = "Authorization";

}
