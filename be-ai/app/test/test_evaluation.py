import asyncio
from app.evaluation.service import EvaluationService
from app.db.mongo import get_mongo, connect_mongo, close_mongo
import json

async def main():
    await connect_mongo()
    # MongoDB 연결
    db = await get_mongo()
    # 서비스 인스턴스 생성
    service = EvaluationService(db)

    # 테스트용 article_id와 submissions 예시
    article_id = "68cb717ba816ba6286b8213a"  # 실제 ObjectId로 교체
    submissions = [
        {
            "sentence_id": 0,
            "user_translation": "메타는 향상된 증강 현실을 포함한 첫번째 스마트 안경인 Ray-Band를 발표했습니다."
        },
        {
            "sentence_id": 1,
            "user_translation": "메타는 증강 현실을 위한 내장 스크린을 갖춘 최초의 레이밴을 포함하여 세 가지 새로운 AI 스마트 안경을 발표했습니다.",
        },
        {
            "sentence_id": 2,
            "user_translation": "메타 레이밴 디스플레이는 불운한 구글 글래스 이후 주류 브랜드의 헤드업 디스플레이가 장착된 최초의 스마트 안경이 될 것입니다.",
        },
        {
            "sentence_id": 3,
            "user_translation": "그들은 웨어러블 기술처럼 너무 명백하게 보이지 않도록 고전적인 Wayfarer와 같은 스타일을 사용하면서도 여전히 카메라, 스피커 및 마이크를 가지고 있습니다.",
        },
        {
            "sentence_id": 4,
            "user_translation": "작고 밝고 선명한 컬러 디스플레이가 오른쪽 렌즈 내부에 투사되어 착용자의 시선 바로 아래에 떠 있는 것처럼 보이며 텍스트와 이미지부터 라이브 영상 통화에 이르기까지 모든 것을 보여줄 수 있습니다.",
        },
        {
            "sentence_id": 5,
            "user_translation": "디스플레이는 안경과 상호 작용할 때 나타나지만 외부에서는 보이지 않습니다.",
        },
        {
            "sentence_id": 6,
            "user_translation": "LED는 카메라가 활성화될 때 다른 사람에게 경고합니다.",
        },
        {
            "sentence_id": 7,
            "user_translation": "안경은 수요일 메타 커넥트 이벤트에서 마크 주커버그 메타 CEO에 의해 공개되었습니다.",
        },
        {
            "sentence_id": 8,
            "user_translation": '주커버그는 캘리포니아 멘로 파크에 있는 기술 거대 기업 본사에서 연설하면서 "안경은 AI가 당신이 보는 것을 볼 수 있고, 당신이 듣는 것을 들을 수 있게 하며, 궁극적으로 당신이 원하는 것을 이미지나 비디오와 같이 생성할 수 있게 해주는 유일한 형태입니다."라고 말했습니다.',
        },
        {
            "sentence_id": 9,
            "user_translation": "데모 중 약간의 딸꾹질이 있었는데, 주커버그는 이를 이벤트의 와이파이 탓으로 돌렸습니다.",
        },
        {
            "sentence_id": 10,
            "user_translation": "이 회사의 인기 있는 Ray-Ban Meta AI 셰이드와 유사하게, 새 안경은 팔에 터치 패널과 직접적인 상호 작용을 위한 음성 제어 기능을 갖추고 있습니다.",
        },
        {
            "sentence_id": 11,
            "user_translation": "그들은 또한 손 제스처를 사용하여 렌즈의 전화와 같은 인터페이스를 제어하기 위해 팔뚝의 전기 충동을 감지할 수 있는 방수 팔찌와 함께 배송됩니다.",
        },
        {
            "sentence_id": 12,
            "user_translation": "신경 밴드는 스크린 없는 스마트워치처럼 착용되며 꼬집기, 쓸기, 탭, 회전 및 가상 d-패드를 사용하는 것과 같은 다른 친숙한 제스처를 감지할 수 있습니다.",
        },
        {
            "sentence_id": 13,
            "user_translation": "올해 말에는 손가락으로 필기할 수 있게 될 것입니다.",
        },
        {
            "sentence_id": 14,
            "user_translation": "안경은 안드로이드 또는 아이폰에 블루투스 연결이 필요하며 텍스트 및 WhatsApp, Messenger 및 Instagram을 포함한 메타의 다양한 앱을 통한 메시징 및 화상 통화를 지원합니다.",
        },
        {
            "sentence_id": 15,
            "user_translation": "그들은 대화의 라이브 캡션 또는 번역을 보여줄 수 있고, 길찾기, 음악 재생 제어를 제공하며, 디스플레이는 사진을 찍기 전에 뷰파인더로 사용될 수 있습니다.",
        },
        {
            "sentence_id": 16,
            "user_translation": "메타의 AI 챗봇은 또한 단계별 레시피, 그림 또는 랜드마크에 대한 세부 정보, 또는 카메라를 사용하여 실제 세계에 대한 기타 정보를 포함하여 질문에 대한 그림 및 텍스트 답변을 보여줄 수 있습니다.",
        },
        {
            "sentence_id": 17,
            "user_translation": "그들은 최대 6시간의 혼합 사용에 지속되며 최대 30시간의 배터리 수명을 위해 접을 수 있는 케이스에서 충전됩니다.",
        },
        {
            "sentence_id": 18,
            "user_translation": "메타 레이밴 디스플레이 안경은 9월 30일부터 미국에서 $799부터 판매되며, 2026년 초 영국, 프랑스, 이탈리아 및 캐나다에서 판매됩니다.",
        },
        {
            "sentence_id": 19,
            "user_translation": "디스플레이 안경과 함께, 메타는 또한 스포츠를 위해 디자인된 디스플레이가 없는 오클리 스마트 안경 세트를 공개했습니다.",
        },
        {
            "sentence_id": 20,
            "user_translation": "오클리 메타 뱅가드는 브랜드의 레이더 또는 M-프레임 스포츠 안경과 유사한 랩어라운드 디자인을 가지고 있지만, 코 부분에 중앙 카메라, 마이크 및 음악, 통화, AI 및 운동 중 콘텐츠 캡처를 위한 스피커가 있습니다.",
        },
        {
            "sentence_id": 21,
            "user_translation": "무게는 66g이고, 렌즈를 교체할 수 있으며, 방수 기능이 있고, 한 번 충전으로 최대 9시간 동안 지속되며, 다양한 크기의 교체 가능한 코패드로 안전하게 착용할 수 있습니다.",
        },
        {
            "sentence_id": 22,
            "user_translation": "메타는 선도적인 스포츠 추적기 제조업체인 가민과 제휴하여 안경을 회사의 시계 및 자전거 컴퓨터와 연결했습니다.",
        },
        {
            "sentence_id": 23,
            "user_translation": "사용자는 달리기 또는 다른 활동 중에 현재 속도, 페이스, 심박수 또는 거리에 대한 데이터를 요청할 수 있으며, 안경 내부의 LED는 특정 목표 지표에 도달하면 깜박입니다.",
        },
        {
            "sentence_id": 24,
            "user_translation": "이 카메라는 또한 착용자가 매 킬로미터마다, 특정 속도, 고도 또는 심박수 임계값과 같은 이정표에 도달할 때 자동으로 비디오 클립을 캡처하고, 데이터 오버레이와 함께 연결하여 레이스, 등반 또는 운동에서 주요 이벤트의 하이라이트를 만들 수 있습니다.",
        },
        {
            "sentence_id": 25,
            "user_translation": "이미지와 비디오는 스포츠 소셜 네트워크인 Strava에 바로 공유할 수 있습니다.",
        },
        {
            "sentence_id": 26,
            "user_translation": "오클리 메타 뱅가드는 £499(€549/$499)에 판매되며, 10월 21일부터 배송되며, 배터리 수명이 두 배 늘어나고 해상도가 더 높은 비디오 카메라가 장착된 2세대 오리지널 레이밴 메타 AI 안경은 £379(€419/$379/A$599)에 판매됩니다.",
        },
    ]

    result = await service.score_translation(article_id, submissions, "123")
    
    # 결과를 텍스트 파일로 저장
    with open("evaluation_result.txt", "w", encoding="utf-8") as f:
        f.write(json.dumps(result, ensure_ascii=False, indent=2))

    await close_mongo()

if __name__ == "__main__":
    asyncio.run(main())
