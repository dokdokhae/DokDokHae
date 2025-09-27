import React, { useState } from 'react';

export interface NewsLayoutProps {
    title: string;
    sentences: { sentenceNumber: number; originalText: string; paragraphEnd?: boolean }[];
    selected?: number | null;
    scraps?: number[]; // 스크랩된 문장 번호 배열
    onSelect?: (n: number) => void;
    onTitleScrap?: () => void; // 타이틀 스크랩 토글
    isTitleScrapped?: boolean; // 타이틀 스크랩 상태
    setSentenceRef?: (sentenceNumber: number) => (el: HTMLDivElement | null) => void;
    /** 빨간색으로 표시할 '틀린 문장' 번호 목록 (리포트에서 사용) */
    wrongSentenceNumbers?: number[];
    /** 제목이 오답일 경우 빨간색 표시 (리포트에서 사용) */
    isTitleWrong?: boolean;
}

export const NewsLayout: React.FC<NewsLayoutProps> = ({
    title,
    sentences,
    selected = null,
    scraps = [],
    onSelect,
    isTitleScrapped = false,
    setSentenceRef,
    wrongSentenceNumbers,
    isTitleWrong,
}) => {
    const scrapSet = React.useMemo(() => new Set(scraps), [scraps]);
    const [hoveredSentence, setHoveredSentence] = useState<number | null>(null);

    return (
        <div style={{ height: 'auto', overflowY: 'auto', background: "var(--color-neutral-light-300)", border: '1px solid var(--color-neutral-light-500)', borderRadius: '12px', padding: '16px' }}>
            <div
                role="button"
                tabIndex={0}
                onClick={() => onSelect?.(0)}
                onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') onSelect?.(0);
                }}
                onMouseEnter={() => setHoveredSentence(0)}
                onMouseLeave={() => setHoveredSentence(null)}
                style={{
                    cursor: 'pointer',
                    borderRadius: '6px',
                    padding: '4px 0px', // Y-padding 줄임
                    marginBottom: 16,
                    transition: 'background 0.2s ease',
                }}
            >
                <h3 className='h3' style={{ 
                    margin: 0, 
                    display: 'inline', 
                    padding: '4px 12px',
                    borderRadius: '6px',
                    background: isTitleScrapped ? 'linear-gradient(0deg, var(--color-primary-100), var(--color-primary-100))' : hoveredSentence === 0 ? 'var(--color-neutral-light-500)' : 'transparent',
                    transition: 'background 0.2s ease',
                    boxDecorationBreak: 'clone', /* 줄바꿈 시에도 스타일 유지 */
                    color: isTitleWrong ? 'var(--color-error-900)' : 'var(--color-neutral-dark-900)',
                }}>{title}</h3>
            </div>
            <div>
                {sentences.map((c) => (
                    <div key={c.sentenceNumber} ref={setSentenceRef?.(c.sentenceNumber)} style={{ marginBottom: c.paragraphEnd ? "30px" : 0 }}>
                        <div
                            role="button"
                            tabIndex={0}
                            onClick={() => onSelect?.(c.sentenceNumber)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') onSelect?.(c.sentenceNumber);
                            }}
                            onMouseEnter={() => setHoveredSentence(c.sentenceNumber)}
                            onMouseLeave={() => setHoveredSentence(null)}
                            style={{
                                cursor: 'pointer',
                                borderRadius: '6px',
                                padding: '2px 0px', // Y-padding 줄임
                                transition: 'background 0.2s ease, border 0.2s ease',
                            }}
                            aria-pressed={selected === c.sentenceNumber}
                        >
                            <p className='p1' style={{
                                display: 'inline',
                                padding: '3px 12px',
                                borderRadius: '6px',
                                background: scrapSet.has(c.sentenceNumber)
                                    ? 'linear-gradient(0deg, var(--color-primary-100), var(--color-primary-100))'
                                    : selected === c.sentenceNumber ? 'var(--color-neutral-light-300)' : hoveredSentence === c.sentenceNumber ? 'var(--color-neutral-light-500)' :'transparent',
                                transition: 'background 0.2s ease',
                                boxDecorationBreak: 'clone', /* 줄바꿈 시에도 스타일 유지 */
                                color: 'var(--color-neutral-dark-900)',
                            }}>
                                <span style={wrongSentenceNumbers?.includes(c.sentenceNumber) ? { color: 'var(--color-error-900)' } : undefined}>
                                    {c.originalText}
                                </span>
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};