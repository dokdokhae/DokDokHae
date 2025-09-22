use dokdokhae;

db.evaluate.insertMany([
    {
        "_id": ObjectId("68c9204c852a5a52f678065e"),
        "member_id": 1,
        "created_at": "2025-08-28T04:52:16.474Z",
        "updated_at": "2025-09-15T08:00:00Z",
        "article_id": "68c9204c852a5a52f678065c",
        "score": 88,
        "analysis": [
            {
                "sentence_id": 0,
                "user_translation": "한국 출생률이 한 세대 만에 가장 빠른 속도로 급증하다",
                "is_correct": true,
                "feedback": ""
            },
            {
                "sentence_id": 1,
                "user_translation": "한국의 출산율은 4월에 30년 이상 만에 가장 빠른 속도로 급증하여, 세계 최저 출산율로 고심하는 국가의 회복에 대한 잠정적인 신호를 제공했다고 공식 데이터가 보여주었다.",
                "is_correct": false,
                "feedback": "번역이 다소 길고 부자연스러운 부분이 있습니다."
            },
            {
                "sentence_id": 2,
                "user_translation": "4월에 태어난 아기의 수는 20,717명에 달했으며...",
                "is_correct": true,
                "feedback": ""
            }
        ]
    }
]);
