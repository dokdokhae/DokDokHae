import React from 'react';
import type { NewsToken } from './news';
import type { GrammarAnalysis } from './TranslationCard';

export interface AnalyzedTextProps {
  originalText: string;
  tokens: NewsToken[];
  grammarAnalysis: GrammarAnalysis[];
  showHint: boolean;
  onTokenClick: (token: NewsToken, event: React.MouseEvent<HTMLSpanElement>) => void;
}

export const AnalyzedText: React.FC<AnalyzedTextProps> = ({
  originalText,
  tokens,
  grammarAnalysis,
  showHint,
  onTokenClick,
}) => {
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

  // 토큰에 offset을 계산하여 추가
  const augmentedTokens = React.useMemo(() => {
    console.log('augmentedTokens 계산 중 - tokens:', tokens, 'originalText:', originalText);
    if (!tokens.length || !originalText) {
      console.log('tokens가 비어있거나 originalText가 없음');
      return [];
    }
    const result: (NewsToken & { start: number; end: number })[] = [];
    let currentIndex = 0;
    for (const token of tokens) {
      const index = originalText.indexOf(token.text, currentIndex);
      if (index !== -1) {
        result.push({ ...token, start: index, end: index + token.text.length });
        currentIndex = index + token.text.length;
        console.log(`토큰 "${token.text}" 찾음: ${index}-${index + token.text.length}`);
      } else {
        const lowerIndex = originalText.toLowerCase().indexOf(token.text.toLowerCase(), currentIndex);
        if (lowerIndex !== -1) {
          result.push({ ...token, start: lowerIndex, end: lowerIndex + token.text.length });
          currentIndex = lowerIndex + token.text.length;
          console.log(`토큰 "${token.text}" (소문자로) 찾음: ${lowerIndex}-${lowerIndex + token.text.length}`);
        } else {
          console.log(`토큰 "${token.text}" 찾을 수 없음`);
        }
      }
    }
    console.log('최종 augmentedTokens:', result);
    return result.sort((a, b) => a.start - b.start);
  }, [tokens, originalText]);

  // 텍스트 덩어리를 받아 클릭 가능한 토큰들로 렌더링
  const renderClickableTokens = (text: string, textStartOffset: number) => {
    console.log(`renderClickableTokens 호출: text="${text}", offset=${textStartOffset}`);
    if (!tokens.length) {
      console.log('tokens가 비어있음, 일반 텍스트 반환');
      return <>{text}</>;
    }

    const relevantTokens = augmentedTokens.filter(
      (token) => token.start < textStartOffset + text.length && token.end > textStartOffset,
    );
    console.log('관련 토큰들:', relevantTokens);
    if (!relevantTokens.length) {
      console.log('관련 토큰 없음, 일반 텍스트 반환');
      return <>{text}</>;
    }

    const parts: React.ReactNode[] = [];
    let lastIndexInText = 0;

    relevantTokens.forEach((token) => {
      const localStart = Math.max(0, token.start - textStartOffset);
      const localEnd = Math.min(text.length, token.end - textStartOffset);

      if (localStart > lastIndexInText) {
        parts.push(text.substring(lastIndexInText, localStart));
      }

      const tokenText = text.substring(localStart, localEnd);
      parts.push(
        <span
          key={`token-${token.start}-${token.lemma}`}
          className="tc-token"
          onClick={(e) => onTokenClick(token, e)}
        >
          {tokenText}
        </span>,
      );
      lastIndexInText = localEnd;
    });

    if (lastIndexInText < text.length) {
      parts.push(text.substring(lastIndexInText));
    }
    return <>{parts}</>;
  };

  // ===== 원문에 하이라이트 + 괄호 출력 =====
  const renderAnalyzedText = () => {
    if (!showHint || grammarAnalysis.length === 0) {
      return <span>{renderClickableTokens(originalText, 0)}</span>;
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
    const singleBoundaries: { pos: number; type: 'open' | 'close'; style: 'paren' | 'bracket' | 'curly' }[] = [];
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
      let ch: string;
      if (b.style === 'paren') {
        ch = b.type === 'open' ? '(' : ')';
      } else if (b.style === 'curly') {
        ch = b.type === 'open' ? '{' : '}';
      } else {
        ch = b.type === 'open' ? '[' : ']';
      }
      
      (b.type === 'open' ? opensAt : closesAt)[b.pos] = [
        ...((b.type === 'open' ? opensAt : closesAt)[b.pos] || []),
        ch,
      ];
    });

    const pushPlain = (to: number) => {
      if (cursor < to) {
        const textSlice = originalText.slice(cursor, to);
        parts.push(<span key={`plain-${cursor}`}>{renderClickableTokens(textSlice, cursor)}</span>);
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

      // 해당 문법 덩어리 - Universal Dependencies 정보 포함
      const text = originalText.slice(it.start, it.end);
      
      // 절 타입 정보와 상세 설명을 data attribute로 전달
      const dataAttributes: Record<string, string> = {
        'data-index': it.index.toString(),
        'data-dep-tag': it.depTag || '',
      };
      
      if (it.clauseType) {
        dataAttributes['data-clause-type'] = it.clauseType;
      }
      
      if (it.boundary) {
        dataAttributes['data-boundary'] = it.boundary;
      }
      
      // 툴팁용 title 속성 생성
      let titleText = it.label;
      if (it.description) {
        titleText += `: ${it.description}`;
      }
      if (it.depTag) {
        titleText += ` (${it.depTag})`;
      }

      parts.push(
        <span
          key={`grammar-${it.index}`}
          id={`grammar-element-${it.index}`}
          className={`tc-grammar tc-grammar--${it.type}${
            it.clauseType === 'reported_speech' ? ' tc-grammar--reported' : ''
          }`}
          title={titleText}
          {...dataAttributes}
        >
          <span className="tc-grammar__text">{renderClickableTokens(text, it.start)}</span>
          {it.badge !== 'none' && (
            <span
              className={`tc-grammar__badge ${
                it.badge === 'above' ? 'tc-grammar__badge--above' : 'tc-grammar__badge--below'
              }`}
            >
              {it.label}
              {/* ccomp/xcomp 차이점을 시각적으로 표시 */}
              {(it.type === 'ccomp' || it.type === 'xcomp') && it.clauseType && (
                <span className="tc-grammar__clause-indicator">
                  {it.clauseType === 'finite' && '⚡'}
                  {it.clauseType === 'nonfinite' && '◯'}
                  {it.clauseType === 'control' && '↗'}
                  {it.clauseType === 'reported_speech' && '💬'}
                </span>
              )}
            </span>
          )}
          
          {/* Universal Dependencies 상세 정보 표시 (디버그/개발용) */}
          {process.env.NODE_ENV === 'development' && it.depTag && (
            <span className="tc-grammar__debug-info">
              {it.depTag}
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
      const textSlice = originalText.slice(cursor);
      parts.push(<span key="plain-tail">{renderClickableTokens(textSlice, cursor)}</span>);
    }

    return <>{parts}</>;
  };

  const hasModifiers = React.useMemo(
    () => grammarAnalysis.some((a) => a.type === 'modifier' && a.modifies !== undefined),
    [grammarAnalysis],
  );

  return (
    <div
      className={`tc-original-container ${
        showHint ? 'tc-original-container--analyzed' : ''
      } ${showHint && hasModifiers ? 'has-modifiers' : ''}`.trim()}
    >
      <p className="tc-original-text">{renderAnalyzedText()}</p>
    </div>
  );
};
