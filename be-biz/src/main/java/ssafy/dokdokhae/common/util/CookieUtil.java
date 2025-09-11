package ssafy.dokdokhae.common.util;

import java.util.Arrays;
import java.util.Base64;
import java.util.Objects;
import java.util.Optional;

import org.apache.commons.lang3.StringUtils;
import org.springframework.http.ResponseCookie;
import org.springframework.util.SerializationUtils;

import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public final class CookieUtil {
	private CookieUtil() {}

	public static Optional<Cookie> getCookie(HttpServletRequest request, String cookieName) {
		Cookie[] cookies = request.getCookies();

		if (cookies == null) {
			return Optional.empty();
		}

		return Arrays.stream(cookies)
			.filter(cookie -> cookie.getName().equals(cookieName))
			.findFirst();
	}

	public static void addCookie(HttpServletResponse response,
		String cookieName, String cookieValue, int maxAge) {
		ResponseCookie cookie = ResponseCookie.from(cookieName, cookieValue)
			.path("/")
			.sameSite("None")
			.httpOnly(false)
			.secure(true)
			.maxAge(maxAge)
			.build();
		response.addHeader("Set-Cookie", cookie.toString());
	}

	public static void deleteCookie(HttpServletRequest request, HttpServletResponse response, String cookieName) {
		Optional<Cookie> optionalCookie = getCookie(request, cookieName);
		if (optionalCookie.isPresent()) {
			Cookie cookie = optionalCookie.get();
			cookie.setValue("");
			cookie.setPath("/");
			cookie.setMaxAge(0);
			response.addCookie(cookie);
		}
	}

	public static <T> String serialize(T request) {
		return Base64.getUrlEncoder().encodeToString(SerializationUtils.serialize(request));
	}

	public static <T> T deserialize(Cookie cookie, Class<T> clz) {
		if (StringUtils.isBlank(cookie.getValue()) || Objects.isNull(cookie.getValue())){
			return null;
		}

		return clz.cast(SerializationUtils.deserialize(Base64.getUrlDecoder().decode(cookie.getValue())));
	}
}
