export type Level = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export interface Question {
  id: string;                // 고유 ID
  level: Level;              // CEFR 레벨
  prompt: string;            // 문제 문장
  options: [string, string, string, string];         // 보기 4개
  answerIndex: number;  
  score: number;     // 정답 인덱스(0~3)
}

export const questions: Question[] = [
  // A1 (예시)
  {
    id: 'A1-1',
    level: 'A1',
    prompt: 'My name is Anna. I ___ from Spain.',
    options: ['am', 'is', 'are', 'be'],
    answerIndex: 0,
    score: 0
  },
  {
    id: 'A1-2',
    level: 'A1',
    prompt: 'This is my brother. ___ name is Tom.',
    options: ['His', 'He', 'Him', "He's"],
    answerIndex: 0,
    score: 0
  },
  // A2
  {
    id: 'A2-1',
    level: 'A2',
    prompt: 'We ___ to the supermarket yesterday to buy some food.',
    options: ['go', 'goes', 'went', 'going'],
    answerIndex: 2,
    score: 5

  },
  {
    id: 'A2-2',
    level: 'A2',
    prompt: 'It\'s very late. I think we should ___ a taxi.',
    options: ['take', 'make', 'do', 'put'],
    answerIndex: 0,
    score: 5
  },
  // B1
  {
    id: 'B1-1',
    level: 'B1',
    prompt: 'She hasn\'t seen her best friend ___ last summer.',
    options: ['for', 'since', 'during', 'from'],
    answerIndex: 1,
    score: 10
  },
  {
    id: 'B1-2',
    level: 'B1',
    prompt: 'If I ___ enough money, I will buy a new laptop.',
    options: ['have', 'had', 'will have', 'having'],
    answerIndex: 0,
    score: 10

  },
  // B2 (난이도 ↑)
  {
    id: 'B2-1',
    level: 'B2',
    prompt: 'By the time we arrived, the play ___ already ___.',
    options: ['has / started', 'had / started', 'was / starting', 'would / start'],
    answerIndex: 1,
    score: 15

  },
  {
    id: 'B2-2',
    level: 'B2',
    prompt: 'Not only ___ the report late, but it also contained several mistakes.',
    options: ['was he submitting', 'he submitted', 'did he submit', 'was the report'],
    answerIndex: 3,
    score: 15
  },
  // C1
  {
    id: 'C1-1',
    level: 'C1',
    prompt: 'Had I known about the traffic, I ___ earlier.',
    options: ['will leave', 'would have left', 'would leave', 'had left'],
    answerIndex: 1,
    score: 20
  },
  // C2
  {
    id: 'C2-1',
    level: 'C2',
    prompt: 'The professor\'s analysis was so ___ that it dismantled long-held assumptions.',
    options: ['cursory', 'profound', 'superficial', 'ambiguous'],
    answerIndex: 1,
    score: 20
  }
];

// levelTestPage에서 사용할 수 있도록 problem 배열 export
export const problem = questions;