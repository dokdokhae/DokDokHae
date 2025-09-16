import React, { useState } from 'react';
import './TranslationCard.css';
import type { NewsToken } from './news';
import { NewsVoca } from './NewsVoca';
import { AnalyzedText } from './AnalyzedText';
import { ModifierArrows } from './ModifierArrows';
import { TranslationInput } from './TranslationInput';
import { CardHeader } from './CardHeader';

/** 문장 내 문법 요소 정의 */
export interface GrammarAnalysis {
  /** 문법 요소 타입 */
  type:
    | 'subject'     // S
    | 'verb'        // V
    | 'object'      // O
    | 'complement'  // C
    | 'adverbial'   // 부사/전치사구
    | 'modifier';   // 수식어(관계사 등)

  /** 텍스트 내 시작/끝 인덱스 (반개방구간) */
  start: number;
  end: number;

  /** 뱃지(label) 텍스트 (예: 'S', 'V', '관계사', '전치사구', 'mod' 등) */
  label: string;

  /** 수식 대상 인덱스(수식어인 경우) */
  modifies?: number;

  /** 경계 괄호 표시: 전치사구/관계절을 이미지처럼 묶어 보여주기 */
  boundary?: 'paren' | 'bracket';

  /** 라벨 배지 위치: 이미지처럼 항상 보이게 */
  badge?: 'below' | 'above' | 'none';

  /**
   * 여러 요소를 하나의 큰 괄호로 묶고 싶을 때 사용.
   * 같은 groupId를 공유하는 요소들의 최소 start ~ 최대 end를 자동으로 [ ]로 감쌈.
   * (관계절 전체 묶음 표현에 사용)
   */
  groupId?: string;
}

export interface TranslationCardProps {
  type: 'title' | 'sentence';
  sentenceNumber?: number;
  originalText: string;
  translatedText?: string;
  isBookmarked?: boolean;
  maxCharCount?: number;
  grammarAnalysis?: GrammarAnalysis[];
  tokens?: NewsToken[];
  onToggleBookmark?: () => void;
  onTranslationChange?: (text: string) => void;
  onHintClick?: () => void;
  placeholder?: string;
}

/** 뉴스 기사 번역 카드 컴포넌트 */
export const TranslationCard: React.FC<TranslationCardProps> = ({
  type,
  sentenceNumber,
  originalText,
  translatedText = '',
  isBookmarked = false,
  maxCharCount = 200,
  grammarAnalysis = [],
  tokens = [],
  onToggleBookmark,
  onTranslationChange,
  onHintClick,
  placeholder = '번역을 입력하세요...',
}) => {
  const [inputValue, setInputValue] = useState(translatedText);
  const [showHint, setShowHint] = useState(false);
  const [vocaPopover, setVocaPopover] = useState<{
    top: number;
    left: number;
    token: NewsToken;
  } | null>(null);

  // TODO: 실제 스크랩된 단어 목록은 외부 상태(e.g., Recoil, Redux)로 관리해야 합니다.
  const [scrappedWords, setScrappedWords] = useState<Set<string>>(new Set());

  // 디버깅: tokens 확인
  React.useEffect(() => {
    console.log('TranslationCard tokens:', tokens);
    console.log('TranslationCard originalText:', originalText);
  }, [tokens, originalText]);

  // ===== 팝업 외부 클릭 시 닫기 =====
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const popoverElement = document.querySelector('.news-voca');
      // 팝업이 열려 있고, 클릭된 영역이 팝업 외부일 때 닫기
      if (vocaPopover && popoverElement && !popoverElement.contains(event.target as Node)) {
        setVocaPopover(null);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [vocaPopover]);

  const handleTranslationChange = (text: string) => {
    setInputValue(text);
    onTranslationChange?.(text);
  };

  const handleHintClick = () => {
    setShowHint((v) => !v);
    onHintClick?.();
  };

  const handleTokenClick = (
    token: NewsToken,
    event: React.MouseEvent<HTMLSpanElement>,
  ) => {
    event.stopPropagation(); // 이벤트 버블링 중단

    // 이미 같은 토큰 팝업이 열려있으면 닫기
    if (vocaPopover?.token === token) {
      setVocaPopover(null);
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    // 기준 컨테이너를 .tc-card로 변경
    const containerRect = event.currentTarget.closest('.tc-card')
      ?.getBoundingClientRect();

    if (containerRect) {
      // 팝업 크기 고려하여 위치 계산
      const popupWidth = 320;
      const popupHeight = 200; // 대략적인 높이
      
      // 기본 위치: 토큰 아래쪽
      let top = rect.bottom - containerRect.top + 8;
      let left = rect.left - containerRect.left + rect.width / 2 - popupWidth / 2;
      
      // 컨테이너 경계 체크 및 조정
      if (top + popupHeight > containerRect.height) {
        // 아래쪽 공간이 부족하면 위쪽에 표시
        top = rect.top - containerRect.top - popupHeight - 8;
      }
      
      if (left < 0) {
        left = 8;
      } else if (left + popupWidth > containerRect.width) {
        left = containerRect.width - popupWidth - 8;
      }

      setVocaPopover({
        top,
        left,
        token,
      });
    }
  };

  const handleScrapWord = (token: NewsToken) => {
    // TODO: 실제 단어 스크랩 API 호출 로직으로 대체해야 합니다.
    console.log('Scrapping word:', token.lemma);
    setScrappedWords((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(token.lemma)) {
        newSet.delete(token.lemma);
      } else {
        newSet.add(token.lemma);
      }
      return newSet;
    });
  };


  return (
    <div className="tc-card">
      <CardHeader
        type={type}
        sentenceNumber={sentenceNumber}
        isBookmarked={isBookmarked}
        showHint={showHint}
        onToggleBookmark={onToggleBookmark}
        onHintClick={handleHintClick}
      />

      {/* 원문 */}
      <div className="tc-original">
        <AnalyzedText
          originalText={originalText}
          tokens={tokens}
          grammarAnalysis={grammarAnalysis}
          showHint={showHint}
          onTokenClick={handleTokenClick}
        />
        <ModifierArrows
          grammarAnalysis={grammarAnalysis}
          showHint={showHint}
        />
      </div>

      {/* 단어 모달창 - 카드 레벨에서 렌더링 */}
      {vocaPopover && (
        <NewsVoca
          top={vocaPopover.top}
          left={vocaPopover.left}
          token={vocaPopover.token}
          isScrapped={scrappedWords.has(vocaPopover.token.lemma)}
          onScrap={() => handleScrapWord(vocaPopover.token)}
          onClose={() => setVocaPopover(null)}
        />
      )}

      {/* 번역 입력 */}
      <TranslationInput
        value={inputValue}
        placeholder={placeholder}
        maxCharCount={maxCharCount}
        onChange={handleTranslationChange}
      />
    </div>
  );
};
