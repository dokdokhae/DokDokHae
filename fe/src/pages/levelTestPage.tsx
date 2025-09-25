// src/pages/LevelTestPage.tsx
import React, { useMemo, useState, useEffect } from 'react';
import { getTestInit } from '../services/api/me';

import { Button } from '../components/common/Button';
import { ProgressBar } from '../components/common/ProgressBar';
import { ProblemCard } from '../features/problem/ProblemCard';
import Confetti from '../components/common/Confetti';

import { useQuiz } from '../hooks/useLevelTest';
import { initTest, SignUp } from '../services/api/me';
import { problem } from '../features/problem/problem';

import ClockIcon from '../assets/icons/clock.svg?react';
import BrainIcon from '../assets/icons/brain.svg?react';
import NewspaperIcon from '../assets/icons/newspaper.svg?react';
import Swal from 'sweetalert2';

// 페이지 단계
type Step = 'intro' | 'test' | 'done';

interface LevelTestPageProps {
  /** 메인으로 이동 등 외부 네비게이션이 필요할 경우 전달 */
  onExit?: () => void;
  /** 평가 모드: band(총점 기반) | strict(구간 전부 정답 시 상위레벨) */
  evaluationMode?: 'band' | 'strict';
}

const LevelTestPage: React.FC<LevelTestPageProps> = ({
  onExit,
  evaluationMode = 'strict', // 기본값: 전 단계 전부 맞춰야 상위 레벨
}) => {
  // 화면 단계 관리
  const [step, setStep] = useState<Step>('intro');

  useEffect(() => {
    const fetchData = async () => {
      const testInit = await getTestInit();
      if (testInit) {
        Swal.fire('이미 회원가입을 완료하셨습니다.');
        window.location.href = '/recommend';
      }
    };
    fetchData();
  }, []);

  // 퀴즈 상태 관리
  const {
    currentIndex, current, answers, isSubmitted,
    isLast, canGoNext, progressText,
    select, selectDontKnow,
    next, submit,
  } = useQuiz(problem, {
    evaluationMode,
    requireAnswerBeforeNext: true, // 답하지 않으면 다음으로 못 넘어감 (모르겠음은 답으로 인정)
  });

  // 현재 문제의 선택 상태 파생
  const selected = answers[currentIndex];
  const dontKnowSelected = selected === -2;

  // 총점 계산: 정답인 문제의 score 합산
  const totalScore = useMemo(() => {
    return answers.reduce<number>((sum, ans, idx) => {
      if (ans === problem[idx]?.answerIndex) {
        return sum + (problem[idx]?.score || 0);
      }
      return sum;
    }, 0);
  }, [answers]);

  // 진행 퍼센트 (프로그레스바)
  const percent = useMemo(() => {
    const total = problem.length;
    return Math.round(((currentIndex + 1) / total) * 100);
  }, [currentIndex]);

  // 선택된 관심사 로드
  const getSelectedCategories = (): string[] => {
    try {
      const raw = localStorage.getItem('selectedCategories');
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  };

  // 시작 버튼
  const handleStart = () => {
    setStep('test');
    // 필요 시 초기화 로직 추가 가능
  };

  // 완료(제출) 버튼
  const handleSubmit = async () => {
    submit();
    try {
      const categories = getSelectedCategories();
      await SignUp(totalScore, categories);
      await initTest();
      localStorage.removeItem('selectedCategories');
    } catch (_) {}
    setStep('done');
  };

  // “메인으로” 버튼
  const handleExit = () => {
    if (onExit) onExit();
    else {
      // 외부 라우터가 없다면 기본 동작: 인트로로 복귀
      setStep('intro');
      // 페이지 리셋을 원하면 useQuiz에 reset을 노출해 호출
      // reset();
    }
  };

  // 건너뛰기: 완료 페이지로 이동하고 완료 POST 처리 (점수 0)
  const handleSkip = async () => {
    try {
      const categories = getSelectedCategories();
      await SignUp(0, categories);
      await initTest();
      localStorage.removeItem('selectedCategories');
    } catch (_) {}
    setStep('done');
  };

  // ─────────────────────────────────────────────────────────
  // 렌더
  if (step === 'intro') {
    return (
      <div style={{ 
        padding: '48px 16px', 
        display: 'grid', 
        placeItems: 'center',
      }}>
        <div style={{ maxWidth: 450, width: '100%', textAlign: 'center' }}>
          {/* 메인 타이틀 */}
          <h2 style={{ marginBottom: 8 }}>
            영어 레벨 테스트
          </h2>
          
          {/* 서브타이틀 */}
          <p className="p1" 
          style={{ 
            color: 'var(--color-neutral-dark-500)', 
            marginBottom: 28,
          }}>
            10문제의 간단한 테스트로 레벨을 측정합니다
          </p>

          {/* 정보 카드 */}
          <section
            style={{
              margin: '0 0 28px',
              padding: '35px 0px',
              borderRadius: 12,
              background: 'var(--color-neutral-light-300)',
              border: '1px solid var(--color-neutral-light-500)',
              textAlign: 'center',
            }}
          >
            {/* 테스트 정보 섹션 */}
            <h4 className="h4" style={{ margin: '0 0 16px' }}>
              테스트 정보
            </h4>
            
            <ul style={{
              listStyle: 'none',
              padding: 0,
              margin: '0 0 16px',
              display: 'inline-grid',
              gap: 8,
              textAlign: 'left',
            }}>
              <li style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-start',
                gap: 8,
              }}>
                <ClockIcon style={{ width: 16, height: 16 }} />
                <p className="p1">약 5~7분 소요 (10문제)</p>
              </li>
              <li style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-start',
                gap: 8,
              }}>
                <NewspaperIcon style={{ width: 16, height: 16 }} />
                <p className="p1">독해, 어휘, 문법 종합 평가</p>
              </li>
              <li style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-start',
                gap: 8,
              }}>
                <BrainIcon style={{ width: 16, height: 16 }} />
                <p className="p1">CEFR 기준 정확한 레벨 측정</p>
              </li>
            </ul>

            {/* 측정 가능한 레벨 섹션 */}
            <h4 className="h4" style={{ marginTop: 40, marginBottom: 20 }}>
              측정 가능한 레벨
            </h4>
            
            {/* 레벨 그룹들 */}
            <div style={{ display: 'inline-grid', gap: 12 }}>
              {/* 초급 (제목 + 태그 한 줄) */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, justifyContent: 'flex-start' }}>
                <h5 className="h5" style={{ fontWeight: 'var(--font-weight-semibold)', minWidth: 40, textAlign: 'left' }}>초급</h5>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {['A1', 'A2', 'B1'].map((lv) => (
                    <span
                      key={lv}
                      style={{
                        fontSize: 'var(--font-size-p2)',
                        padding: '0px 10px',
                        borderRadius: 5,
                        background: 'var(--color-neutral-light-100)',
                        border: '1px solid var(--color-neutral-light-500)'
                      }}
                    >
                      <p className="p2">{lv}</p>
                    </span>
                  ))}
                </div>
              </div>

              {/* 중급 (제목 + 태그 한 줄) */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, justifyContent: 'flex-start' }}>
                <h5 className="h5" style={{ fontWeight: 'var(--font-weight-semibold)', minWidth: 40, textAlign: 'left' }}>중급</h5>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {['B2', 'C1'].map((lv) => (
                    <span
                      key={lv}
                      style={{
                        fontSize: 'var(--font-size-p2)',
                        padding: '0px 10px',
                        borderRadius: 5,
                        background: 'var(--color-neutral-light-100)',
                        border: '1px solid var(--color-neutral-light-500)'
                      }}
                    >
                      <p className="p2">{lv}</p>
                    </span>
                  ))}
                </div>
              </div>

              {/* 고급 (제목 + 태그 한 줄) */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, justifyContent: 'flex-start' }}>
                <h5 className="h5" style={{ fontWeight: 'var(--font-weight-semibold)', minWidth: 40, textAlign: 'left' }}>고급</h5>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {['C2'].map((lv) => (
                    <span
                      key={lv}
                      style={{
                        padding: '0px 10px',
                        borderRadius: 5,
                        background: 'var(--color-neutral-light-100)',
                        border: '1px solid var(--color-neutral-light-500)'
                      }}
                    >
                      <p className="p2">{lv}</p>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 버튼들 */}
          <div style={{ display: 'grid', gap: 8, justifyContent: 'center' }}>
            <Button onClick={handleStart} primary label="시작" />
            <button
              type="button"
              onClick={handleSkip}
              style={{
                background: 'none',
                color: 'var(--color-neutral-dark-500)',
                border: 'none',
                padding: 8,
                cursor: 'pointer',
                textDecoration: 'underline',
              }}
            >
              <p className="p1">건너뛰기</p>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (step === 'test') {
    return (
      <div style={{ padding: '32px 16px', display: 'grid', gap: 16, placeItems: 'center' }}>
        <div style={{ width: '100%', maxWidth: 720 }}>
          <ProgressBar value={percent} topLeftLabel="진행률" topRightLabel={progressText} tone="secondary"/>

          {/* 문제 카드 (화면에 하나) */}
          <div style={{ marginTop: 24 }}>
            <ProblemCard
              questionNumber={currentIndex + 1}
              prompt={current.prompt}
              options={current.options}
              selectedOptionIndex={selected >= 0 ? (selected as 0 | 1 | 2 | 3) : -1}
              onChange={(index) => select(index as 0 | 1 | 2 | 3)}
              disabled={isSubmitted}
            />
          </div>

          {/* 하단 컨트롤 */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginTop: 16,
              gap: 12,
            }}
          >

            <div style={{ display: 'grid', justifyItems: 'center' }}>
              {!isLast ? (
                <Button onClick={next} nonactive={!canGoNext} label="다음" />
              ) : (
                <Button onClick={handleSubmit} nonactive={!canGoNext} label="완료" />
              )}

              <button
                type="button"
                onClick={() => {
                  selectDontKnow();
                  if (!isLast) {
                    next();
                  } else {
                    handleSubmit();
                  }
                }}
                aria-pressed={dontKnowSelected}
                style={{
                  background: 'none',
                color: 'var(--color-neutral-dark-500)',
                border: 'none',
                padding: 8,
                cursor: 'pointer',
                textDecoration: 'underline',
                }}
              >
                <p className="p1">잘 모르겠어요</p>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // step === 'done'
  return (
    <div style={{
      position: 'relative',
      height: '90vh',
      display: 'grid',
      padding: 24,
    }}>
      <Confetti show={true} />

      <div style={{ alignSelf: 'flex-end', textAlign: 'center' }}>
        <h2 className="h2">회원가입이 완료 되었습니다!</h2>
      </div>
      <div style={{ display: 'grid', justifyItems: 'center', alignItems: 'flex-end', marginBottom: 100 }}>
      <Button onClick={handleExit} label="메인으로" />
      </div>
    </div>
  );
};

export default LevelTestPage;
