package ssafy.dokdokhae.common.docs;

import java.util.Map;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import ssafy.dokdokhae.common.response.ApiSuccessResponse;
import ssafy.dokdokhae.member.domain.Member;

@Tag(name = "Me API", description = "마이페이지 관련 API")
public interface MemberControllerDocs {

	@Operation(summary = "초기 테스트 등록", description = "사용자의 초기 테스트를 등록합니다.")
	ApiSuccessResponse<Void> initTest(Member member);

	@Operation(summary = "초기 테스트 여부 확인", description = "사용자가 초기 테스트를 했는지 여부를 확인합니다.")
	ApiSuccessResponse<Map<String, Boolean>> testInit(Member member);
}
