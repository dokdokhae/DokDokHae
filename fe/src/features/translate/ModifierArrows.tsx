import React from 'react';
import type { GrammarAnalysis } from './TranslationCard';

export interface ModifierArrowsProps {
  grammarAnalysis: GrammarAnalysis[];
  showHint: boolean;
}

export const ModifierArrows: React.FC<ModifierArrowsProps> = ({
  grammarAnalysis,
  showHint,
}) => {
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
          
          // 실제 텍스트 요소 찾기 (.tc-grammar__text)
          const modifierTextElement = modifierElement.querySelector('.tc-grammar__text');
          const targetTextElement = targetElement.querySelector('.tc-grammar__text');
          
          const modifierRect = (modifierTextElement || modifierElement).getBoundingClientRect();
          const targetRect = (targetTextElement || targetElement).getBoundingClientRect();

          if (containerRect) {
            // 컨테이너 기준 상대 좌표
            const modifierX =
              modifierRect.left - containerRect.left + modifierRect.width / 2;
            const modifierY = modifierRect.top - containerRect.top + 64;
            const targetX = targetRect.left - containerRect.left + targetRect.width;
            const targetY = targetRect.top - containerRect.top + 64;

            // 화살표를 텍스트 바로 위에 위치시키기
            const arrowStartY = modifierY - 3; // 텍스트 바로 위
            const arrowEndY = targetY - 3; // 텍스트 바로 위
            
            // 베지어 곡선의 제어점을 두 점 사이의 위쪽으로 설정
            const controlY = Math.min(arrowStartY, arrowEndY) - 25;
            const pathData = `M ${modifierX} ${arrowStartY} Q ${(modifierX + targetX) / 2} ${controlY} ${targetX} ${arrowEndY}`;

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

  return <>{renderModifierArrows()}</>;
};
