package ssafy.dokdokhae.auth.service;

import static org.springframework.http.HttpStatus.*;
import static ssafy.dokdokhae.common.exception.BizErrorCode.*;
import static ssafy.dokdokhae.common.exception.BizErrorCode.TOKEN_INVALID;
import static ssafy.dokdokhae.common.security.jwt.token.AuthTokenType.*;

import org.apache.commons.lang3.StringUtils;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import lombok.RequiredArgsConstructor;
import ssafy.dokdokhae.common.exception.BizErrorCode;
import ssafy.dokdokhae.common.exception.BizException;
import ssafy.dokdokhae.common.redis.RedisRepository;
import ssafy.dokdokhae.common.security.jwt.provider.JwtTokenCreator;
import ssafy.dokdokhae.common.security.jwt.provider.JwtTokenValidator;
import ssafy.dokdokhae.common.security.jwt.token.AuthToken;
import ssafy.dokdokhae.common.security.oauth2.AccountContext;
import ssafy.dokdokhae.member.domain.Member;

@Service
@Transactional(readOnly = true)
@RequiredArgsConstructor
public class AuthService {
	private final JwtTokenValidator jwtTokenValidator;
	private final JwtTokenCreator jwtTokenCreator;
	private final RedisRepository redisRepository;

	public String reissueToken(String refreshToken) {
		if(StringUtils.isBlank(refreshToken)) {
			throw new BizException(REFRESH_TOKEN_NOT_EXIST_IN_COOKIE);
		}

		Authentication authentication = jwtTokenValidator.getAuthentication(refreshToken);
		AccountContext accountContext = (AccountContext)authentication.getPrincipal();

		validateRefreshToken(refreshToken, accountContext);
		AuthToken newAccessToken = jwtTokenCreator.createToken(authentication, ACCESS);

		return newAccessToken.token();
	}

	private void validateRefreshToken(String oldToken, AccountContext accountContext) {
		if (!jwtTokenValidator.validateToken(oldToken)) {
			throw new BizException(REFRESH_TOKEN_EXPIRED);
		}

		String key = "TOKEN:REFRESH:USER:" + accountContext.getUserId();
		String savedRefreshToken = (String)redisRepository.find(key)
			.orElseThrow(() -> new BizException(REFRESH_TOKEN_EXPIRED));

		if (!oldToken.equals(savedRefreshToken)) {
			throw new BizException(TOKEN_NOT_MATCHED);
		}
	}

	public void logout(Member member) {
		String key = "TOKEN:REFRESH:USER:" + member.getId();
		redisRepository.delete(key);
	}
}
