package ssafy.dokdokhae.common.security.resolver;

import static ssafy.dokdokhae.common.exception.BizErrorCode.*;

import org.springframework.core.MethodParameter;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.stereotype.Component;
import org.springframework.web.bind.support.WebDataBinderFactory;
import org.springframework.web.context.request.NativeWebRequest;
import org.springframework.web.method.support.HandlerMethodArgumentResolver;
import org.springframework.web.method.support.ModelAndViewContainer;

import lombok.RequiredArgsConstructor;
import ssafy.dokdokhae.common.exception.BizErrorCode;
import ssafy.dokdokhae.common.exception.BizException;
import ssafy.dokdokhae.common.security.annotation.AuthMember;
import ssafy.dokdokhae.common.security.oauth2.AccountContext;
import ssafy.dokdokhae.member.domain.Member;
import ssafy.dokdokhae.member.repository.MemberRepository;

@Component
@RequiredArgsConstructor
public class MemberArgumentResolver implements HandlerMethodArgumentResolver {

	private final MemberRepository memberRepository;

	@Override
	public boolean supportsParameter(MethodParameter parameter) {
		boolean hasAnnotation = parameter.hasParameterAnnotation(AuthMember.class);
		boolean isSupportedType = Member.class.isAssignableFrom(parameter.getParameterType())
			|| Long.class.isAssignableFrom(parameter.getParameterType())
			|| long.class.isAssignableFrom(parameter.getParameterType());
		return hasAnnotation && isSupportedType;
	}

	@Override
	public Object resolveArgument(MethodParameter parameter, ModelAndViewContainer mavContainer,
		NativeWebRequest webRequest, WebDataBinderFactory binderFactory) {
		Authentication authentication = SecurityContextHolder.getContext().getAuthentication();

		if (authentication == null || !authentication.isAuthenticated()) {
			AuthMember authMemberAnnotation = parameter.getParameterAnnotation(AuthMember.class);
			if (authMemberAnnotation != null && authMemberAnnotation.required()) {
				throw new BizException(MEMBER_NOT_FOUND);
			}
			return null;
		}

		Long memberId = ((AccountContext)authentication.getPrincipal()).getUserId();
		Class<?> parameterType = parameter.getParameterType();
		if (Member.class.isAssignableFrom(parameterType)) {
			return memberRepository.findById(memberId)
				.orElseThrow(() -> new BizException(BizErrorCode.MEMBER_NOT_FOUND));
		}

		throw new BizException(INVALID_PARAMETER);
	}
}
