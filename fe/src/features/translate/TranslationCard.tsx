import React, { useState } from 'react';
import './TranslationCard.css';
import BookmarkIcon from '../../assets/icons/bookmark_fill.svg?react';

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
  onToggleBookmark,
  onTranslationChange,
  onHintClick,
  placeholder = '번역을 입력하세요...',
}) => {
  const [inputValue, setInputValue] = useState(translatedText);
  const [showHint, setShowHint] = useState(false);

  // ===== 화살표 위치 재계산 =====
  React.useEffect(() => {
    if (!showHint) return;

    const updateArrowPositions = () => {
      const modifierConnections = grammarAnalysis
        .map((analysis, index) => ({ ...analysis, index }))
        .filter((a) => a.type === 'modifier' && a.modifies !== undefined);

      modifierConnections.forEach((modifier) => {
        const modifierElement = document.getElementById(
          `grammar-element-${modifier.index}`
        );
        const targetElement = document.getElementById(
          `grammar-element-${modifier.modifies}`
        );
        const arrowPath = document.querySelector(
          `[data-modifier="${modifier.index}"][data-target="${modifier.modifies}"]`
        ) as SVGPathElement | null;

        if (modifierElement && targetElement && arrowPath) {
          const containerRect =
            modifierElement.closest('.tc-original-container')?.getBoundingClientRect();
          const modifierRect = modifierElement.getBoundingClientRect();
          const targetRect = targetElement.getBoundingClientRect();

          if (containerRect) {
            // 컨테이너 기준 상대 좌표
            const modifierX =
              modifierRect.left - containerRect.left + modifierRect.width / 2;
            const modifierY = modifierRect.top - containerRect.top - 8;
            const targetX = targetRect.left - containerRect.left + targetRect.width / 2;
            const targetY = targetRect.top - containerRect.top - 8;

            // 단순한 2차 베지어
            const controlY = Math.min(modifierY, targetY) - 20;
            const pathData = `M ${modifierX} ${modifierY} Q ${(modifierX + targetX) / 2} ${controlY} ${targetX} ${targetY}`;

            arrowPath.setAttribute('d', pathData);
          }
        }
      });
    };

    // 초기 위치 설정 + 리사이즈 대응
    setTimeout(updateArrowPositions, 80);
    window.addEventListener('resize', updateArrowPositions);
    return () => window.removeEventListener('resize', updateArrowPositions);
  }, [showHint, grammarAnalysis]);

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    if (newValue.length <= maxCharCount) {
      setInputValue(newValue);
      onTranslationChange?.(newValue);
    }
  };

  const handleHintClick = () => {
    setShowHint((v) => !v);
    onHintClick?.();
  };

  const getLabel = () => (type === 'title' ? 'Title' : `Sentence ${sentenceNumber || 'n'}`);
  const currentCharCount = inputValue.length;

  // ===== 그룹(관계절 등) 범위 계산 =====
  const computeGroups = React.useCallback(() => {
    const groups: Record<
      string,
      { start: number; end: number }
    > = {};

    grammarAnalysis.forEach((a) => {
      if (!a.groupId) return;
      if (!groups[a.groupId]) {
        groups[a.groupId] = { start: a.start, end: a.end };
      } else {
        groups[a.groupId].start = Math.min(groups[a.groupId].start, a.start);
        groups[a.groupId].end = Math.max(groups[a.groupId].end, a.end);
      }
    });

    return groups;
  }, [grammarAnalysis]);

  // ===== 원문에 하이라이트 + 괄호 출력 =====
  const renderAnalyzedText = () => {
    if (!showHint || grammarAnalysis.length === 0) {
      return <span>{originalText}</span>;
    }

    const groups = computeGroups();
    const parts: React.ReactElement[] = [];
    let cursor = 0;

    // 위치 기준 정렬
    const items = [...grammarAnalysis]
      .map((a, i) => ({ ...a, index: i }))
      .sort((a, b) => a.start - b.start);

    // 그룹 경계들을 미리 표기: groupId로 묶인 범위에 bracket 출력
    const groupBoundaries: { pos: number; type: 'open' | 'close' }[] = [];
    Object.values(groups).forEach(({ start, end }) => {
      groupBoundaries.push({ pos: start, type: 'open' });
      groupBoundaries.push({ pos: end, type: 'close' });
    });

    // 단일 요소의 boundary(전치사구 등)도 경계로 추가
    const singleBoundaries: { pos: number; type: 'open' | 'close'; style: 'paren' | 'bracket' }[] = [];
    items.forEach((it) => {
      if (it.boundary) {
        singleBoundaries.push({ pos: it.start, type: 'open', style: it.boundary });
        singleBoundaries.push({ pos: it.end, type: 'close', style: it.boundary });
      }
    });

    // 특정 위치에 출력할 괄호 모음 생성
    const opensAt: Record<number, string[]> = {};
    const closesAt: Record<number, string[]> = {};
    groupBoundaries.forEach((b) => {
      const ch = b.type === 'open' ? '[' : ']';
      (b.type === 'open' ? opensAt : closesAt)[b.pos] = [
        ...((b.type === 'open' ? opensAt : closesAt)[b.pos] || []),
        ch,
      ];
    });
    singleBoundaries.forEach((b) => {
      const ch = b.style === 'paren' ? (b.type === 'open' ? '(' : ')') : (b.type === 'open' ? '[' : ']');
      (b.type === 'open' ? opensAt : closesAt)[b.pos] = [
        ...((b.type === 'open' ? opensAt : closesAt)[b.pos] || []),
        ch,
      ];
    });

    const pushPlain = (to: number) => {
      if (cursor < to) {
        parts.push(<span key={`plain-${cursor}`}>{originalText.slice(cursor, to)}</span>);
        cursor = to;
      }
    };

    items.forEach((it) => {
      // 앞쪽 일반 텍스트 및 앞 괄호
      pushPlain(it.start);

      // 열리는 괄호들 출력
      (opensAt[it.start] || []).forEach((ch, idx) => {
        parts.push(
          <span key={`open-${it.start}-${idx}`} className="tc-boundary">
            {ch}
          </span>
        );
      });

      // 해당 문법 덩어리
      const text = originalText.slice(it.start, it.end);
      parts.push(
        <span
          key={`grammar-${it.index}`}
          id={`grammar-element-${it.index}`}
          className={`tc-grammar tc-grammar--${it.type}`}
          data-index={it.index}
        >
          <span className="tc-grammar__text">{text}</span>
          {it.badge !== 'none' && (
            <span
              className={`tc-grammar__badge ${
                it.badge === 'above' ? 'tc-grammar__badge--above' : 'tc-grammar__badge--below'
              }`}
            >
              {it.label}
            </span>
          )}
        </span>
      );

      // 뒤 괄호들 출력
      (closesAt[it.end] || []).forEach((ch, idx) => {
        parts.push(
          <span key={`close-${it.end}-${idx}`} className="tc-boundary">
            {ch}
          </span>
        );
      });

      cursor = it.end;
    });

    // 잔여 텍스트
    if (cursor < originalText.length) {
      parts.push(<span key="plain-tail">{originalText.slice(cursor)}</span>);
    }

    return <>{parts}</>;
  };

  // ===== 수식 관계 화살표 =====
  const renderModifierArrows = () => {
    if (!showHint || grammarAnalysis.length === 0) return null;

    const modifierConnections = grammarAnalysis
      .map((analysis, index) => ({ ...analysis, index }))
      .filter((a) => a.type === 'modifier' && a.modifies !== undefined);

    return modifierConnections.map((modifier, connectionIndex) => (
      <svg
        key={`arrow-${connectionIndex}`}
        className="tc-modifier-arrow"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 5,
        }}
      >
        <defs>
          <marker
            id={`arrowhead-${connectionIndex}`}
            markerWidth="10"
            markerHeight="7"
            refX="9"
            refY="3.5"
            orient="auto"
          >
            <polygon points="0 0, 10 3.5, 0 7" />
          </marker>
        </defs>
        <path
          className="tc-arrow-path"
          data-modifier={modifier.index}
          data-target={modifier.modifies}
          markerEnd={`url(#arrowhead-${connectionIndex})`}
        />
      </svg>
    ));
  };

  const hasModifiers = React.useMemo(
    () => grammarAnalysis.some((a) => a.type === 'modifier' && a.modifies !== undefined),
    [grammarAnalysis],
  );

  return (
    <div className="tc-card">
      <div className="tc-header">
        <span className="tc-label">{getLabel()}</span>

        <button
          type="button"
          className={`tc-info-btn ${showHint ? 'tc-info-btn--active' : ''}`}
          onClick={handleHintClick}
          aria-label={`${type} 문법 힌트`}
          title={showHint ? '문법 힌트 숨기기' : '문법 힌트 보기'}
        >
          <svg
            className="tc-info-icon"
            xmlns="http://www.w3.org/2000/svg"
            height="16px"
            viewBox="0 -960 960 960"
            width="16px"
          >
            <path d="M440-280h80v-240h-80v240Zm40-320q17 0 28.5-11.5T520-640q0-17-11.5-28.5T480-680q-17 0-28.5 11.5T440-640q0 17 11.5 28.5T480-600Zm0 520q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Z" />
          </svg>
        </button>

        <div className="tc-header-right">
          <button
            type="button"
            className={`tc-bookmark ${isBookmarked ? 'is-active' : ''}`}
            onClick={onToggleBookmark}
            aria-pressed={isBookmarked}
            aria-label={isBookmarked ? '북마크 제거' : '북마크 추가'}
            title="북마크"
          >
            <BookmarkIcon className="tc-bookmark__icon" />
          </button>
        </div>
      </div>

      {/* 원문 */}
      <div className="tc-original">
        <div
          className={`tc-original-container ${
            showHint ? 'tc-original-container--analyzed' : ''
          } ${showHint && hasModifiers ? 'has-modifiers' : ''}`.trim()}
        >
          <p className="tc-original-text">{renderAnalyzedText()}</p>
          {renderModifierArrows()}
        </div>
      </div>

      {/* 번역 입력 */}
      <div className="tc-input-container">
        <textarea
          className="tc-input"
          value={inputValue}
          onChange={handleInputChange}
          placeholder={placeholder}
          maxLength={maxCharCount}
          rows={3}
        />
        <div className="tc-input-counter">{currentCharCount}/{maxCharCount}</div>
      </div>
    </div>
  );
};
