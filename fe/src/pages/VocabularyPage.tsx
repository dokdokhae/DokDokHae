import React, { useState, useEffect, useMemo } from 'react';
import { VocabularyCard } from '../features/vocabulary/VocabularyCard';
import { Button } from '../components/common/Button';
import { getBookMarkWords, unbookmarkWord as apiUnbookmarkWord, updateBookMarkWords } from '../services/api/me';


type TabType = 'all' | 'unlearned' | 'learned';

type MappedWord = {
  id: string; // client-only key
  word: string;
  meaning: string;
  meaningGroups: { pos: string; meanings: string[] }[];
  examples: { sentence: string; url?: string; translation?: string }[];
  examplePage: number;
  exampleTotal: number;
  exampleArticleIds: string[];
  isCompleted: boolean;
  isBookmarked: boolean;
  // legacy pagination fields (not used now)
  currentPage: number;
  totalPages: number;
};

export const VocabularyPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('all');
  const [words, setWords] = useState<MappedWord[]>([]);
  // const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const learnedParam = useMemo(() => {
    if (activeTab === 'unlearned') return 'STUDYING';
    if (activeTab === 'learned') return 'COMPLETED';
    return undefined;
  }, [activeTab]);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        // setLoading(true);
        setIsLoading(true);
        setError(null);
        const data = await getBookMarkWords(learnedParam);
        if (!mounted) return;
        const mapped: MappedWord[] = (data.words || []).map((item, idx) => {
          const meaningGroups = (item.definitions || []).map(d => ({ pos: d.pos, meanings: d.meaning || [] }));
          const examples = (item.examples || []).map(ex => ({
            sentence: ex.sentence,
            url: ex.articleId ? `/translate/${encodeURIComponent(ex.articleId)}` : '#',
            translation: ex.translation,
          }));
          return {
            id: `${item.word}-${idx}`,
            word: item.word,
            meaning: meaningGroups[0]?.meanings?.[0] || '',
            meaningGroups,
            examples,
            examplePage: 1,
            exampleTotal: Math.max(1, examples.length || 1),
            exampleArticleIds: (item.examples || []).map(ex => ex.articleId),
            isCompleted: item.wordStatus === 'COMPLETED',
            isBookmarked: Boolean(item.wordLike),
            currentPage: 1,
            totalPages: Math.max(1, (item.definitions || []).length || 1),
          };
        });
        setWords(mapped);
      } catch (e: any) {
        if (!mounted) return;
        setError(e?.message ?? '단어 목록을 불러오지 못했습니다.');
      } finally {
        // if (mounted) setLoading(false);
        if (mounted) setIsLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, [learnedParam]);

  const getFilteredWords = () => {
    if (activeTab === 'unlearned') {
      return words.filter(w => !w.isCompleted);
    }
    if (activeTab === 'learned') {
      return words.filter(w => w.isCompleted);
    }
    return words;
  };

  const handleToggleComplete = async (wordId: string) => {
    const target = words.find(w => w.id === wordId);
    if (!target) return;
    const nextStatus = target.isCompleted ? 'STUDYING' : 'COMPLETED';
    setWords(prev => prev.map(w => w.id === wordId ? { ...w, isCompleted: !w.isCompleted } : w));
    try {
      await updateBookMarkWords(target.word, nextStatus);
    } catch (e) {
      setWords(prev => prev.map(w => w.id === wordId ? { ...w, isCompleted: !w.isCompleted } : w));
      console.error('학습 상태 변경 실패', e);
    }
  };

  const handleToggleBookmark = async (wordId: string) => {
    const target = words.find(w => w.id === wordId);
    if (!target) return;
    // 스크랩 해제 시 즉시 목록에서 제거 (낙관적 업데이트)
    if (target.isBookmarked) {
      const prevWords = words;
      setWords(prev => prev.filter(w => w.id !== wordId));
      try {
        await apiUnbookmarkWord(target.word);
      } catch (e) {
        // 실패 시 복구
        setWords(prevWords);
        console.error('북마크 해제 실패', e);
      }
      return;
    }
    // (추가는 기사 화면 플로우에서 처리)
  };

  const handleSpeakerClick = (wordId: string) => {
    const target = words.find(w => w.id === wordId);
    if (!target) return;
    console.log('스피커 버튼 클릭', target.word);
  };

  const handleExampleChange = (wordId: string, direction: 'prev' | 'next') => {
    setWords(prev => prev.map(word => {
      if (word.id === wordId) {
        const delta = direction === 'prev' ? -1 : 1;
        const newPage = Math.min(word.exampleTotal, Math.max(1, word.examplePage + delta));
        return { ...word, examplePage: newPage };
      }
      return word;
    }));
  };

  const filteredWords = getFilteredWords();
  if (isLoading) {
    return (
      <div>
        <div style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "300px",
          gap: "24px"
        }}>
          <p style={{ fontSize: "1.2rem", color: "#888" }}>로딩 중입니다...</p>
          <div style={{
            display: "flex",
            gap: "12px",
            height: "32px",
            alignItems: "flex-end"
          }}>
            {[0, 1, 2].map(i => (
              <span
                key={i}
                style={{
                  display: "inline-block",
                  width: "12px",
                  height: "12px",
                  borderRadius: "50%",
                  background: "var(--color-primary-500)",
                  animation: `bounce 1s infinite`,
                  animationDelay: `${i * 0.2}s`
                }}
              />
            ))}
            <style>
              {`
              @keyframes bounce {
                0%, 80%, 100% { transform: translateY(0); }
                40% { transform: translateY(-16px); }
              }
            `}
            </style>
          </div>
        </div>
      </div>
    );
  };


  // if (loading) {
  //   return <div style={{ padding: '24px' }}>불러오는 중...</div>;
  // }
  if (error) {
    return <div style={{ padding: '24px', color: 'var(--color-error-900)' }}>{error}</div>;
  }

  return (
    <div style={{
      minHeight: '90vh',
      padding: '0'
    }}>
      {/* 메인 컨텐츠 */}
      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '24px'
      }}>
        {/* 페이지 제목 */}
        <h2 className="h2"
          style={{
            margin: '0 0 24px 0'
          }}>
          나의 단어장
        </h2>

        {/* 탭 네비게이션 */}
        <div style={{
          display: 'flex',
          gap: '8px',
          marginBottom: '24px'
        }}>
          <Button
            label={`전체 단어`}
            size="small"
            third={activeTab !== 'all'}
            secondary={activeTab === 'all'}
            onClick={() => setActiveTab('all')}
            style={{ padding: '0 4px' }}
          />
          <Button
            label={`미학습 단어`}
            size="small"
            secondary={activeTab === 'unlearned'}
            third={activeTab !== 'unlearned'}
            onClick={() => setActiveTab('unlearned')}
            style={{ padding: '0 4px' }}
          />
          <Button
            label={`학습 단어`}
            size="small"
            secondary={activeTab === 'learned'}
            third={activeTab !== 'learned'}
            onClick={() => setActiveTab('learned')}
            style={{ padding: '0 4px' }}
          />
        </div>

        <div style={{
          width: '100%',
          height: '1px',
          backgroundColor: 'var(--color-neutral-dark-900)',
          margin: '16px 0'
        }} />

        {/* 단어 카드 리스트 */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '16px'
        }}>
          {filteredWords.length > 0 ? (
            filteredWords.map((word) => (
              <VocabularyCard
                key={word.id}
                word={word.word}
                meanings={word.meaningGroups}
                examples={word.examples}
                currentExamplePage={word.examplePage}
                totalExamplePages={word.exampleTotal}
                isCompleted={word.isCompleted}
                isBookmarked={word.isBookmarked}
                onSpeakerClick={() => handleSpeakerClick(word.id)}
                onToggleComplete={() => handleToggleComplete(word.id)}
                onToggleBookmark={() => handleToggleBookmark(word.id)}
                onExamplePrev={() => handleExampleChange(word.id, 'prev')}
                onExampleNext={() => handleExampleChange(word.id, 'next')}
              />
            ))
          ) : (
            <p className="p1">
              저장된 단어가 없어요! 공부하러 가볼까요?
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
