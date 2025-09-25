export interface ReportEntry {
  sentenceNumber: number;
  description: string; // original sentence
  userAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
  isBookmarked: boolean;
  aiFeedback?: string;
}

export interface ReportMock {
  score: number; // 0~100
  wrongSentenceNumbers: number[]; // 좌측 기사 하이라이트용 (틀린 문장 번호)
  entries: ReportEntry[];
}

// 리포트 페이지용 데모 데이터
const demoSentences = [
  {
    sentenceNumber: 1,
    description: "The innovative AI technology is transforming educational systems worldwide.",
    correctAnswer: "혁신적인 AI 기술이 전 세계 교육 시스템을 변화시키고 있습니다.",
  },
  {
    sentenceNumber: 2,
    description: "Students can now access personalized learning experiences through digital platforms.",
    correctAnswer: "학생들은 이제 디지털 플랫폼을 통해 개인화된 학습 경험에 접근할 수 있습니다.",
  },
  {
    sentenceNumber: 3,
    description: "This represents a significant shift in how education is delivered and consumed.",
    correctAnswer: "이는 교육이 전달되고 소비되는 방식의 중요한 변화를 나타냅니다.",
  },
  {
    sentenceNumber: 4,
    description: "Teachers are adapting their methods to integrate these new technologies effectively.",
    correctAnswer: "교사들은 이러한 새로운 기술을 효과적으로 통합하기 위해 방법을 조정하고 있습니다.",
  },
  {
    sentenceNumber: 5,
    description: "The future of education looks increasingly digital and interactive.",
    correctAnswer: "교육의 미래는 점점 더 디지털화되고 상호작용적으로 보입니다.",
  }
];

export const mockReport: ReportMock = {
  score: 85,
  wrongSentenceNumbers: [2, 4],
  entries: demoSentences.map((d) => {
    // 예시: 일부 문장에 오답/북마크 부여
    if (d.sentenceNumber === 1)
      return {
        sentenceNumber: d.sentenceNumber,
        description: d.description,
        userAnswer: '혁신적인 AI 기술이 전 세계 교육 시스템을 바꾸고 있습니다.',
        correctAnswer: d.correctAnswer,
        isCorrect: true,
        isBookmarked: false,
      };
    if (d.sentenceNumber === 2)
      return {
        sentenceNumber: d.sentenceNumber,
        description: d.description,
        userAnswer: '학생들은 디지털 플랫폼을 통해 학습 경험에 접근할 수 있습니다.',
        correctAnswer: d.correctAnswer,
        isCorrect: false,
        isBookmarked: true,
        aiFeedback: '"개인화된(personalized)"이라는 중요한 의미가 번역에서 누락되었습니다. 또한 "이제"라는 시간 표현도 포함해야 합니다.',
      };
    if (d.sentenceNumber === 3)
      return {
        sentenceNumber: d.sentenceNumber,
        description: d.description,
        userAnswer: '이는 교육이 전달되고 소비되는 방식의 중요한 변화를 나타냅니다.',
        correctAnswer: d.correctAnswer,
        isCorrect: true,
        isBookmarked: false,
      };
    if (d.sentenceNumber === 4)
      return {
        sentenceNumber: d.sentenceNumber,
        description: d.description,
        userAnswer: '교사들은 새로운 기술을 통합하기 위해 방법을 바꾸고 있습니다.',
        correctAnswer: d.correctAnswer,
        isCorrect: false,
        isBookmarked: true,
        aiFeedback: '"효과적으로(effectively)"라는 부사와 "조정하고(adapting)"의 의미를 정확히 번역해야 합니다.',
      };
    return {
      sentenceNumber: d.sentenceNumber,
      description: d.description,
      userAnswer: d.correctAnswer,
      correctAnswer: d.correctAnswer,
      isCorrect: true,
      isBookmarked: false,
    };
  }),
};


