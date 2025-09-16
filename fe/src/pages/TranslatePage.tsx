import React from 'react';
import { NewsLayout } from '../features/translate/NewsLayout';
import { titleCard, sentenceCards } from '../features/translate/news';
import { TranslationCard } from '../features/translate/TranslationCard';
import { NewsButton } from '../features/translate/NewsButton';
import { Button } from '../components/common/Button';

export const TranslatePage: React.FC = () => {
  const [selected, setSelected] = React.useState<number | null>(null);
  const [scraps, setScraps] = React.useState<Set<number>>(new Set());
  const [isLiked, setIsLiked] = React.useState(false);
  const [isTitleScrapped, setIsTitleScrapped] = React.useState(false);
  const [translations, setTranslations] = React.useState<Record<number, string>>({});

  const leftRefs = React.useRef<Record<number, HTMLDivElement | null>>({});
  const rightRefs = React.useRef<Record<number, HTMLDivElement | null>>({});

  const setLeftRef = (n: number) => (el: HTMLDivElement | null) => {
    leftRefs.current[n] = el;
  };
  const setRightRef = (n: number) => (el: HTMLDivElement | null) => {
    rightRefs.current[n] = el;
  };

  const scrollToLeft = (n: number) => leftRefs.current[n]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  const scrollToRight = (n: number) => rightRefs.current[n]?.scrollIntoView({ behavior: 'smooth', block: 'center' });

  const toggleScrap = (n: number) => {
    setScraps((prev) => {
      const next = new Set(prev);
      if (next.has(n)) next.delete(n);
      else next.add(n);
      return next;
    });
  };

  const handleTranslationChange = (sentenceNumber: number, text: string) => {
    setTranslations(prev => ({ ...prev, [sentenceNumber]: text }));
  };

  // 모든 번역칸에 글자가 1개라도 있는지 확인
  const isAllTranslated = React.useMemo(() => {
    // 제목(0번)과 모든 문장 카드들 확인
    const titleTranslation = translations[0] || '';
    const sentenceTranslations = sentenceCards.map(c => translations[c.sentenceNumber] || '');
    
    return titleTranslation.trim().length > 0 && 
           sentenceTranslations.every(translation => translation.trim().length > 0);
  }, [translations, sentenceCards]);

  const handleLike = () => {
    setIsLiked(prev => !prev);
  };

  const handleLink = () => {
    window.open('https://example.com', '_blank');
  };

  const handleTitleScrap = () => {
    setIsTitleScrapped(prev => !prev);
  };

  return (
    <div style={{ padding: '24px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {/* 왼쪽 패널 */}
        <div style={{ maxHeight: '90vh', overflowY: 'auto' }}>
          <div style={{ padding: '8px' }}>
            <NewsLayout
              title={titleCard.originalText}
              sentences={sentenceCards}
              selected={selected}
              scraps={[...scraps]}
              onSelect={(n) => {
                setSelected(n);
                scrollToRight(n);
              }}
              onTitleScrap={handleTitleScrap}
              isTitleScrapped={isTitleScrapped}
              setSentenceRef={setLeftRef}
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', margin: '16px 0', gap: 16 }}>
            <NewsButton type="heart" onClick={handleLike} isActive={isLiked} />
            <NewsButton type="link" onClick={handleLink} />
          </div>
        </div>

        {/* 오른쪽 패널 */}
        <div style={{ maxHeight: '90vh', overflowY: 'auto', padding: '8px', justifyContent: 'center' }}>
          <TranslationCard
            type="title"
            sentenceNumber={0}
            originalText={titleCard.originalText}
            translatedText={translations[0] || ''}
            grammarAnalysis={titleCard.grammarAnalysis}
            tokens={[]} // 제목은 토큰이 없으므로 빈 배열
            isBookmarked={isTitleScrapped}
            onToggleBookmark={handleTitleScrap}
            onTranslationChange={(text) => handleTranslationChange(0, text)}
          />
          {sentenceCards.map((c) => (
            <div key={c.sentenceNumber} ref={setRightRef(c.sentenceNumber)} style={{ margin: '12px 0px' }}>
              <TranslationCard
                type="sentence"
                sentenceNumber={c.sentenceNumber}
                originalText={c.originalText}
                translatedText={translations[c.sentenceNumber] || ''}
                grammarAnalysis={c.grammarAnalysis}
                tokens={c.tokens}
                isBookmarked={scraps.has(c.sentenceNumber)}
                onToggleBookmark={() => toggleScrap(c.sentenceNumber)}
                onTranslationChange={(text) => handleTranslationChange(c.sentenceNumber, text)}
                onHintClick={() => {
                  setSelected(c.sentenceNumber);
                  scrollToLeft(c.sentenceNumber);
                }}
              />
            </div>
          ))}
          <div style={{ margin: '12px 0px', display: 'flex', justifyContent: 'center' }} >
            <Button 
              label="채점하기" 
              onClick={() => {}} 
              nonactive={!isAllTranslated}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TranslatePage;
