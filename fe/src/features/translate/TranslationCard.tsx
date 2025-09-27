import React, { useState } from 'react';
import './TranslationCard.css';
import type { NewsToken } from './news';
import { NewsVoca } from './NewsVoca';
import { AnalyzedText } from './AnalyzedText';
import { ModifierArrows } from './ModifierArrows';
import { TranslationInput } from './TranslationInput';
import { CardHeader } from './CardHeader';
import { bookmarkWord, unbookmarkWord, getWordInterpret, searchWords, type WordInterpretResponse } from '../../services/api/word';

/** 문장 내 문법 요소 정의 - Universal Dependencies 기반 확장 */
export interface GrammarAnalysis {
  /** 문법 요소 타입 - Universal Dependencies 관계 기반 */
  type:
    // 핵심 논항 (Core Arguments)
    | 'subject'           // nsubj, csubj - 주어
    | 'verb'             // ROOT - 동사/서술어
    | 'object'           // obj, iobj - 목적어
    | 'ccomp'            // ccomp - 절 보어 (동사/형용사의 의존절)
    | 'xcomp'            // xcomp - 제어 절 보어 (주어 공유)
    // 수식어 (Modifiers)
    | 'amod'             // amod - 형용사 수식어
    | 'advmod'           // advmod - 부사 수식어  
    | 'nmod'             // nmod - 명사 수식어
    | 'acl'              // acl - 관계절/형용사절
    | 'advcl'            // advcl - 부사절
    // 기타 중요한 관계들
    | 'obl'              // obl - 사격 명사구 (전치사구 등)
    | 'compound'         // compound - 복합어
    | 'det'              // det - 한정사
    | 'prep'             // prep - 전치사 (비표준이지만 시각화용)
    | 'conj'             // conj - 등위접속
    | 'appos'            // appos - 동격
    // 레거시 지원 (하위 호환성)
    | 'complement'       // 일반 보어
    | 'adverbial'        // 일반 부사류
    | 'modifier';        // 일반 수식어

  /** 텍스트 내 시작/끝 인덱스 (반개방구간) */
  start: number;
  end: number;

  /** 뱃지(label) 텍스트 - 한국어 문법 용어 */
  label: string;

  /** 상세 설명 (툴팁용) */
  description?: string;

  /** 수식 대상 인덱스(수식어인 경우) */
  modifies?: number;

  /** 경계 괄호 표시: 절/구를 시각적으로 묶어 표시 */
  boundary?: 'paren' | 'bracket' | 'curly';

  /** 라벨 배지 위치 */
  badge?: 'below' | 'above' | 'none';

  /** Universal Dependencies 원본 태그 */
  depTag?: string;

  /** 절의 유형 (ccomp/xcomp용) */
  clauseType?: 'finite' | 'nonfinite' | 'reported_speech' | 'control';

  groupId?: string;
}

export interface TranslationCardProps {
  type: 'title' | 'sentence';
  articleId: string;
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
  // 문장 재생 제어
  isSentencePlaying?: boolean;
  onToggleSentencePlay?: (text: string, sentenceId?: number) => void;
}

/** 뉴스 기사 번역 카드 컴포넌트 */
export const TranslationCard: React.FC<TranslationCardProps> = ({
  type,
  articleId,
  sentenceNumber,
  originalText,
  translatedText = '',
  isBookmarked = false,
  maxCharCount = 300,
  grammarAnalysis = [],
  tokens = [],
  onToggleBookmark,
  onTranslationChange,
  onHintClick,
  placeholder = '번역을 입력하세요...',
  isSentencePlaying = false,
  onToggleSentencePlay,
}) => {
  const [inputValue, setInputValue] = useState(translatedText);
  const [showHint, setShowHint] = useState(false);
  const [vocaPopover, setVocaPopover] = useState<{
    top: number;
    left: number;
    token: NewsToken;
    sentence: string;
    wordData?: WordInterpretResponse | null;
    isLoading?: boolean;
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

  const handleTokenClick = async (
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
      
      const spaceAbove = rect.top - containerRect.top;
      const spaceBelow = containerRect.bottom - rect.bottom;

      // 배치 우선순위: 기본 아래, 하지만 아래 공간이 부족하고 위가 더 넓으면 위에 배치
      const placeAbove = spaceBelow < popupHeight && spaceAbove > spaceBelow;

      // 기본 위치 계산
      let top = placeAbove
        ? rect.top - containerRect.top - popupHeight - 8
        : rect.bottom - containerRect.top + 8;
      let left = rect.left - containerRect.left + rect.width / 2 - popupWidth / 2;
      
      // 컨테이너 경계 체크 및 조정 (클램프)
      const minTop = 8;
      const maxTop = Math.max(minTop, containerRect.height - popupHeight - 8);
      if (left < 0) {
        left = 8;
      } else if (left + popupWidth > containerRect.width) {
        left = containerRect.width - popupWidth - 8;
      }
      if (top < minTop) {
        top = minTop;
      } else if (top > maxTop) {
        top = maxTop;
      }

      // 팝오버 초기화 (로딩 상태로)
      setVocaPopover({
        top,
        left,
        token,
        sentence: originalText,
        wordData: null,
        isLoading: true,
      });

      // 단어 정보와 북마크 상태를 병렬로 조회
      try {
        const [wordInfo, bookmarked] = await Promise.all([
          searchWords(token.lemma, originalText),
          typeof sentenceNumber === 'number' ? 
            getWordInterpret(articleId, sentenceNumber, token.lemma) : 
            Promise.resolve(false)
        ]);

        // 북마크 상태 업데이트
        if (typeof sentenceNumber === 'number') {
          setScrappedWords((prev) => {
            const next = new Set(prev);
            if (bookmarked) next.add(token.lemma); else next.delete(token.lemma);
            return next;
          });
        }

        // 단어 정보를 포함하여 팝오버 업데이트
        setVocaPopover(prev => prev ? {
          ...prev,
          wordData: wordInfo,
          isLoading: false,
        } : null);
      } catch (e) {
        console.error('단어 정보 조회 실패', e);
        // 에러 시 로딩 상태 해제
        setVocaPopover(prev => prev ? {
          ...prev,
          wordData: null,
          isLoading: false,
        } : null);
      }
    }
  };

  const handleScrapWord = async (token: NewsToken) => {
    if (typeof sentenceNumber !== 'number') return;
    
    // 이미 조회된 단어 정보 사용
    const currentWordData = vocaPopover?.wordData;
    if (!currentWordData) {
      console.error('단어 정보를 찾을 수 없습니다.');
      return;
    }

    try {
      const bookmarked = await getWordInterpret(articleId, sentenceNumber, token.lemma);
      if (bookmarked) {
        // 북마크 해제
        await unbookmarkWord(articleId, sentenceNumber, token.lemma);
        setScrappedWords((prev) => {
          const next = new Set(prev);
          next.delete(token.lemma);
          return next;
        });
      } else {
        // 북마크 추가 - 이미 조회된 단어 정보 사용
        await bookmarkWord(articleId, token.lemma, sentenceNumber, currentWordData.meaning, currentWordData.pos);
        setScrappedWords((prev) => {
          const next = new Set(prev);
          next.add(token.lemma);
          return next;
        });
      }
    } catch (e) {
      console.error('단어 북마크 토글 실패', e);
    }
  };

  // CardHeader/NewsVoca 내부에서 직접 TTS 호출하므로 기본 핸들러는 생략


  return (
    <div className="tc-card">
      <CardHeader
        type={type}
        sentenceNumber={sentenceNumber}
        originalText={originalText}
        isPlaying={type === 'sentence' ? isSentencePlaying : false}
        onTogglePlay={() => {
          if (type === 'sentence') onToggleSentencePlay?.(originalText, sentenceNumber);
        }}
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
          wordData={vocaPopover.wordData}
          isLoading={vocaPopover.isLoading}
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
