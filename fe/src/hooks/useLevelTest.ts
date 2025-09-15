// src/features/quiz/useQuiz.ts
import { useCallback, useMemo, useState } from 'react';

export type Level = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export interface Question {
  id: string;
  level: Level;
  prompt: string;
  options: [string, string, string, string];
  answerIndex: number;
}

/** 답변 값: -1=미선택, -2=잘 모르겠어요, 0~3=보기 선택 */
export type AnswerValue = -2 | -1 | 0 | 1 | 2 | 3;

export type EvaluationMode = 'band' | 'strict';

export interface UseQuizConfig {
  evaluationMode?: EvaluationMode;
  requireAnswerBeforeNext?: boolean;
  initialIndex?: number;
}

const LEVEL_ORDER: Level[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

function groupByLevel(questions: Question[]) {
  const map = new Map<Level, number[]>();
  LEVEL_ORDER.forEach(l => map.set(l, []));
  questions.forEach((q, idx) => map.get(q.level)!.push(idx));
  return map;
}

function mapScoreToLevelBand(totalCorrect: number): Level {
  if (totalCorrect <= 2) return 'A1';
  if (totalCorrect <= 4) return 'A2';
  if (totalCorrect <= 6) return 'B1';
  if (totalCorrect <= 8) return 'B2';
  if (totalCorrect === 9) return 'C1';
  return 'C2';
}

function mapScoreToLevelStrict(questions: Question[], answers: AnswerValue[]): Level {
  const byLevel = groupByLevel(questions);
  let achieved: Level = 'A1';
  for (let i = 0; i < LEVEL_ORDER.length; i++) {
    const level = LEVEL_ORDER[i];
    const idxs = byLevel.get(level)!;
    if (idxs.length === 0) continue;
    const allCorrect = idxs.every(
      (qIdx) => answers[qIdx] === questions[qIdx].answerIndex
    );
    if (!allCorrect) break;
    achieved = level;
  }
  return achieved;
}

export interface QuizResult {
  total: number;
  correct: number;
  wrong: number;
  dontKnow: number;
  perLevel: Record<Level, { total: number; correct: number; wrong: number; dontKnow: number }>;
  achievedLevel: Level;
}

export interface UseQuizReturn {
  currentIndex: number;
  current: Question;
  answers: AnswerValue[];
  isSubmitted: boolean;

  isFirst: boolean;
  isLast: boolean;
  canGoNext: boolean;
  progressText: string;

  select: (optionIndex: 0 | 1 | 2 | 3) => void;
  selectDontKnow: () => void;
  clearCurrent: () => void;

  next: () => void;
  prev: () => void;
  goTo: (index: number) => void;
  reset: () => void;
  submit: () => QuizResult;

  summary: QuizResult;
}

export function useQuiz(questions: Question[], config?: UseQuizConfig): UseQuizReturn {
  const {
    evaluationMode = 'band',
    requireAnswerBeforeNext = true,
    initialIndex = 0,
  } = config || {};

  const [currentIndex, setCurrentIndex] = useState<number>(initialIndex);
  const [answers, setAnswers] = useState<AnswerValue[]>(
    () => Array(questions.length).fill(-1)
  );
  const [submitted, setSubmitted] = useState<boolean>(false);

  const current = questions[currentIndex];
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === questions.length - 1;

  const isAnswered = (v: AnswerValue) => v !== -1;
  const canGoNext = (!requireAnswerBeforeNext || isAnswered(answers[currentIndex]));
  const progressText = `${currentIndex + 1} / ${questions.length}`;

  const perLevel = useMemo(() => {
    const init: Record<Level, { total: number; correct: number; wrong: number; dontKnow: number }> = {
      A1: { total: 0, correct: 0, wrong: 0, dontKnow: 0 },
      A2: { total: 0, correct: 0, wrong: 0, dontKnow: 0 },
      B1: { total: 0, correct: 0, wrong: 0, dontKnow: 0 },
      B2: { total: 0, correct: 0, wrong: 0, dontKnow: 0 },
      C1: { total: 0, correct: 0, wrong: 0, dontKnow: 0 },
      C2: { total: 0, correct: 0, wrong: 0, dontKnow: 0 },
    };
    questions.forEach((q, i) => {
      const bucket = init[q.level];
      bucket.total += 1;
      const a = answers[i];
      if (a === -2) bucket.dontKnow += 1;
      else if (a === q.answerIndex) bucket.correct += 1;
      else if (a !== -1) bucket.wrong += 1; // -1은 미선택
    });
    return init;
  }, [answers, questions]);

  const correct = useMemo(
    () => Object.values(perLevel).reduce((acc, v) => acc + v.correct, 0),
    [perLevel]
  );
  const dontKnow = useMemo(
    () => Object.values(perLevel).reduce((acc, v) => acc + v.dontKnow, 0),
    [perLevel]
  );
  const wrong = useMemo(
    () => Object.values(perLevel).reduce((acc, v) => acc + v.wrong, 0),
    [perLevel]
  );

  const achievedLevel = useMemo<Level>(() => {
    if (evaluationMode === 'strict') {
      return mapScoreToLevelStrict(questions, answers);
    }
    return mapScoreToLevelBand(correct);
  }, [answers, correct, evaluationMode, questions]);

  const summary: QuizResult = useMemo(() => {
    return {
      total: questions.length,
      correct,
      wrong,
      dontKnow,
      perLevel,
      achievedLevel,
    };
  }, [achievedLevel, correct, dontKnow, perLevel, questions.length, wrong]);

  const select = useCallback((optionIndex: 0 | 1 | 2 | 3) => {
    setAnswers(prev => {
      const next = [...prev] as AnswerValue[];
      next[currentIndex] = optionIndex; // 보기 선택
      return next;
    });
  }, [currentIndex]);

  const selectDontKnow = useCallback(() => {
    setAnswers(prev => {
      const next = [...prev] as AnswerValue[];
      // 토글: 이미 -2면 미선택으로 되돌리고, 아니면 -2로 설정
      next[currentIndex] = next[currentIndex] === -2 ? -1 : -2;
      return next;
    });
  }, [currentIndex]);

  const clearCurrent = useCallback(() => {
    setAnswers(prev => {
      const next = [...prev] as AnswerValue[];
      next[currentIndex] = -1; // 미선택으로 초기화
      return next;
    });
  }, [currentIndex]);

  const next = useCallback(() => {
    setCurrentIndex(i => Math.min(questions.length - 1, i + 1));
  }, [questions.length]);

  const prev = useCallback(() => {
    setCurrentIndex(i => Math.max(0, i - 1));
  }, []);

  const goTo = useCallback((index: number) => {
    if (index < 0 || index >= questions.length) return;
    setCurrentIndex(index);
  }, [questions.length]);

  const reset = useCallback(() => {
    setAnswers(Array(questions.length).fill(-1) as AnswerValue[]);
    setCurrentIndex(0);
    setSubmitted(false);
  }, [questions.length]);

  const submit = useCallback<() => QuizResult>(() => {
    setSubmitted(true);
    return {
      total: questions.length,
      correct,
      wrong,
      dontKnow,
      perLevel,
      achievedLevel,
    };
  }, [achievedLevel, correct, dontKnow, perLevel, questions.length, wrong]);

  return {
    currentIndex,
    current,
    answers,
    isSubmitted: submitted,

    isFirst,
    isLast,
    canGoNext,
    progressText,

    select,
    selectDontKnow,
    clearCurrent,

    next,
    prev,
    goTo,
    reset,
    submit,

    summary,
  };
}
