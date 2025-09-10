package ssafy.dokdokhae.common.security.jwt.token;

import lombok.Builder;

@Builder
public record AuthToken(
	Long memberId,
	String token,
	Long expiresIn,
	String expiryDate,
	AuthTokenType type
) {
}
