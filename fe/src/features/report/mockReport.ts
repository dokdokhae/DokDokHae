import { sentenceCards } from '../translate/news';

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

// 간단 목 데이터: news.ts 기반으로 3문장만 채점, 나머지는 정답 처리
const defaults = sentenceCards.map((c) => ({
  sentenceNumber: c.sentenceNumber,
  description: c.originalText,
  correctAnswer: c.translatedText ?? '',
}));

export const mockReport: ReportMock = {
  score: 100,
  wrongSentenceNumbers: [2],
  entries: defaults.map((d) => {
    // 예시: 1,2,3번만 오답/북마크 부여
    if (d.sentenceNumber === 1)
      return {
        sentenceNumber: d.sentenceNumber,
        description: d.description,
        userAnswer: '한국은 기록적인 더운 날을 겪었다.',
        correctAnswer: d.correctAnswer || '한국은 기록적인 더운 날을 경험했다.',
        isCorrect: true,
        isBookmarked: false,
      };
    if (d.sentenceNumber === 2)
      return {
        sentenceNumber: d.sentenceNumber,
        description: d.description,
        userAnswer: '그 회사는 새로운 모델을 발표했다.',
        correctAnswer: d.correctAnswer || '그 회사는 새로운 스마트폰 모델을 출시했다.',
        isCorrect: false,
        isBookmarked: false,
        aiFeedback: 'asjfkdsjfklds로ㅓ럼ㄴㅇ리넝라ㅣㅇ너라ㅣㅁ너라ㅣㅇㄴ머라ㅣㅇ너라ㅣㄴㅁ어라ㅣ아로ㅓㅏ오러ㅏㅇ노라ㅓㄴ오러ㅏ오러ㅏㅇ놀머ㅏㅗㅓㅏafjkldsfjklfjkldsfjkjf',
      };
    if (d.sentenceNumber === 3)
      return {
        sentenceNumber: d.sentenceNumber,
        description: d.description,
        userAnswer: 'NASA는 화성에서 물을 찾았다.',
        correctAnswer: d.correctAnswer || 'NASA는 화성에서 물을 발견했다.',
        isCorrect: true,
        isBookmarked: false,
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


