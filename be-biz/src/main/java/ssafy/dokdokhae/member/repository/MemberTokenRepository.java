package ssafy.dokdokhae.member.repository;

import static ssafy.dokdokhae.common.exception.BizErrorCode.*;

import java.util.Optional;

import org.springframework.stereotype.Repository;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;

import jakarta.security.auth.message.AuthException;
import lombok.RequiredArgsConstructor;
import ssafy.dokdokhae.common.exception.BizErrorCode;
import ssafy.dokdokhae.common.exception.BizException;
import ssafy.dokdokhae.common.redis.RedisRepository;
import ssafy.dokdokhae.common.security.jwt.token.AuthToken;
import ssafy.dokdokhae.common.security.jwt.token.AuthTokenType;

@Repository
@RequiredArgsConstructor
public class MemberTokenRepository {
	private final RedisRepository redisRepository;
	private final ObjectMapper objectMapper;

	private String generateTokenKey(AuthTokenType type, String role, Long memberId) {
		return String.format("TOKEN:%s:%s:%d", type.name(), role, memberId);
	}

	public void saveToken(AuthToken authToken, String role) {
		String key = generateTokenKey(authToken.type(), role, authToken.memberId());
		try {
			String tokenJson = objectMapper.writeValueAsString(authToken);
			redisRepository.save(key, tokenJson, authToken.expiresIn());
		} catch (JsonProcessingException e) {
			throw new BizException(BizErrorCode.SERIALIZATION_ERROR);
		}
	}

	public Optional<AuthToken> findToken(AuthTokenType type, String role, Long userId) {
		String key = generateTokenKey(type, role, userId);
		Optional<Object> result = redisRepository.find(key);
		if (result.isPresent() && result.get() instanceof String) {
			try {
				AuthToken token = objectMapper.readValue((String)result.get(), AuthToken.class);
				return Optional.of(token);
			} catch (JsonProcessingException e) {
				throw new BizException(DESERIALIZATION_ERROR);
			}
		}
		return Optional.empty();
	}

	public void deleteToken(AuthTokenType type, String role, Long userId) {
		String key = generateTokenKey(type, role, userId);
		redisRepository.delete(key);
	}

	public void deleteAllTokens(Long userId, String role) {
		for (AuthTokenType type : AuthTokenType.values()) {
			String key = generateTokenKey(type, role, userId);
			redisRepository.delete(key);
		}
	}
}
