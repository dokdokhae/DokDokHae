package ssafy.dokdokhae.common.docs;

import java.util.Map;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import ssafy.dokdokhae.article.controller.request.WordBookmarkDeleteRequest;
import ssafy.dokdokhae.article.domain.WordStatus;
import ssafy.dokdokhae.common.response.ApiSuccessResponse;
import ssafy.dokdokhae.member.controller.request.WordStatusUpdateRequest;
import ssafy.dokdokhae.member.controller.response.BookmarkWordGetListResponse;
import ssafy.dokdokhae.member.controller.response.MemberScoreGetResponse;
import ssafy.dokdokhae.member.domain.Member;

@Tag(name = "Mypage API", description = "마이페이지 관련 API")
public interface MemberControllerDocs {

	@Operation(summary = "초기 테스트 등록", description = "사용자의 초기 테스트를 등록합니다.")
	ApiSuccessResponse<Void> initTest(Member member);

	@Operation(summary = "초기 테스트 여부 확인", description = "사용자가 초기 테스트를 했는지 여부를 확인합니다.")
	ApiSuccessResponse<Map<String, Boolean>> testInit(Member member);

	@Operation(summary = "사용자 용량 조회", description = "사용자가 완료한 모든 학습의 총점기반으로 디스크 용량 정보를 조회합니다.")
	ApiSuccessResponse<MemberScoreGetResponse> totalScore(Member member);

	@Operation(summary = "사용자 조회", description = "사용자가 이름을 조회합니다.")
	ApiSuccessResponse<Map<String, String>> info(Member member);

	@Operation(summary = "학습 상태별 단어장 조회", description = "나의 단어장에서 특정 학습 상태(STUDYING, COMPLETED)에 있는 단어 목록을 조회합니다. wordStatus 파라미터가 없을 경우, 모든 상태의 단어를 조회합니다.")
	ApiSuccessResponse<BookmarkWordGetListResponse> getBookmarkWords(Member member, WordStatus wordStatus);

	@Operation(summary = "단어 학습 상태 변경", description = "단어장에서 특정 단어의 학습 상태(STUDYING, COMPLETED)를 변경합니다.")
	ApiSuccessResponse<Void> changeBookmarkWord(Member member, WordStatusUpdateRequest request);

	@Operation(summary = "단어 즐겨찾기 취소", description = "사용자가 눌렀던 단어 즐겨찾기를 취소합니다.")
	ApiSuccessResponse<Void> unbookmarkWord(Member member, WordBookmarkDeleteRequest request);
}
