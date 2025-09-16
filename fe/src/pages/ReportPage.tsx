import React from 'react';
import { NewsLayout } from '../features/translate/NewsLayout';
import { sentenceCards, titleCard } from '../features/translate/news';
import { ReportCard } from '../features/report/ReportCard';
import { mockReport } from '../features/report/mockReport';
import { NewsButton } from '../features/translate/NewsButton';

export const ReportPage: React.FC = () => {
  const [selected, setSelected] = React.useState<number | null>(null);
  const leftRefs = React.useRef<Record<number, HTMLDivElement | null>>({});
  const rightRefs = React.useRef<Record<number, HTMLDivElement | null>>({});
  const [isLiked, setIsLiked] = React.useState(false);
  // TranslatePage와 동일한 스크랩 상태 관리
  const [scraps, setScraps] = React.useState<Set<number>>(
    () => new Set(mockReport.entries.filter((e) => e.isBookmarked).map((e) => e.sentenceNumber))
  );
  const [isTitleScrapped, setIsTitleScrapped] = React.useState(false);

  const setLeftRef = (n: number) => (el: HTMLDivElement | null) => { leftRefs.current[n] = el; };
  const setRightRef = (n: number) => (el: HTMLDivElement | null) => { rightRefs.current[n] = el; };
//   const scrollToLeft = (n: number) => leftRefs.current[n]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  const scrollToRight = (n: number) => rightRefs.current[n]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    const handleLike = () => {
    setIsLiked(prev => !prev);
  };

  const handleLink = () => {
    window.open('https://example.com', '_blank');
  };


  const wrongSentenceNumbers = mockReport.wrongSentenceNumbers;

  return (
    <div style={{ padding: '24px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {/* 왼쪽: 기사 (틀린 단어 빨간색) */}
        <div style={{ maxHeight: '80vh', overflowY: 'auto' }}>
          <div style={{ padding: '8px' }}>
            <NewsLayout
              title={titleCard.originalText}
              sentences={sentenceCards}
              selected={selected}
              scraps={[...scraps]}
              onSelect={(n) => { setSelected(n); scrollToRight(n); }}
              isTitleScrapped={isTitleScrapped}
              onTitleScrap={() => setIsTitleScrapped((prev) => !prev)}
              setSentenceRef={setLeftRef}
              wrongSentenceNumbers={wrongSentenceNumbers}
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', margin: '16px 0', gap: 16 }}>
            <NewsButton type="heart" onClick={handleLike} isActive={isLiked} />
            <NewsButton type="link" onClick={handleLink} />
          </div>
        </div>

        {/* 오른쪽: ReportCard (목 데이터 기반) */}
        <div style={{ maxHeight: '80vh', overflowY: 'auto', padding: '8px' }}>
          {/* 점수 표시 */}
          <div className="h3" style={{ margin: '0 0 8px 4px' }}>
            채점 결과 ({mockReport.score}점)
          </div>
          {mockReport.entries.map((e) => (
            <div key={e.sentenceNumber} ref={setRightRef(e.sentenceNumber)} style={{ margin: '12px 0px' }}>
              <ReportCard
                sentenceNumber={e.sentenceNumber}
                description={e.description}
                userAnswer={e.userAnswer}
                correctAnswer={e.correctAnswer}
                isCorrect={e.isCorrect}
                aiFeedback={e.aiFeedback}
                isBookmarked={scraps.has(e.sentenceNumber)}
                onToggleBookmark={() => {
                  setScraps((prev) => {
                    const next = new Set(prev);
                    if (next.has(e.sentenceNumber)) next.delete(e.sentenceNumber);
                    else next.add(e.sentenceNumber);
                    return next;
                  });
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ReportPage;


