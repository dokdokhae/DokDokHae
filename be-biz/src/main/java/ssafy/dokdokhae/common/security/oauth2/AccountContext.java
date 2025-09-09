package ssafy.dokdokhae.common.security.oauth2;

import static ssafy.dokdokhae.common.security.oauth2.Role.*;

import java.util.Collection;
import java.util.Collections;
import java.util.List;
import java.util.Map;

import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.oauth2.core.user.OAuth2User;

import lombok.Builder;
import lombok.Getter;
import lombok.ToString;
import ssafy.dokdokhae.common.exception.BizErrorCode;

@Builder
@Getter
@ToString
public class AccountContext implements UserDetails, OAuth2User {
	private Long userId;
	private List<SimpleGrantedAuthority> roles;

	private String oauth2Id;
	private Map<String, Object> attributes;

	public static AccountContext of(Long userId, List<SimpleGrantedAuthority> roles) {
		return AccountContext.builder()
			.userId(userId)
			.roles(roles)
			.build();
	}

	public static AccountContext ofOAuth2(Long userId, String oauth2Id, Map<String, Object> attributes) {
		return AccountContext.builder()
			.userId(userId)
			.oauth2Id(oauth2Id)
			.attributes(attributes)
			.roles(Collections.singletonList(new SimpleGrantedAuthority(toAuthority(USER))))
			.build();
	}

	public String getRole() {
		return getAuthorities().stream()
			.findFirst()
			.map(auth -> auth.getAuthority().replace("ROLE_", ""))
			.orElseThrow(() -> new BadCredentialsException(BizErrorCode.ROLE_INVALID.name()));
	}

	@Override
	public Collection<? extends GrantedAuthority> getAuthorities() {
		return roles;
	}

	@Override
	public String getPassword() {
		return null;
	}

	@Override
	public String getUsername() {
		return this.oauth2Id;
	}

	@Override
	public Map<String, Object> getAttributes() {
		return this.attributes;
	}

	@Override
	public String getName() {
		return this.oauth2Id;
	}
}
