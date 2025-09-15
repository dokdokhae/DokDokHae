import React, { useState } from 'react';
import { VocabularyCard } from '../features/vocabulary/VocabularyCard';
import { Button } from '../components/common/Button';

export interface WordData {
  id: string;
  word: string;
  meaning: string;
  example: string;
  exampleUrl: string;
  isCompleted: boolean;
  isBookmarked: boolean;
  currentPage: number;
  totalPages: number;
}

type TabType = 'all' | 'unlearned' | 'learned';

export const VocabularyPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('all');
  
  // 샘플 데이터 (실제로는 API에서 가져올 데이터)
  const [words, setWords] = useState<WordData[]>([
    {
      id: '1',
      word: 'Word',
      meaning: '단어',
      example: 'This word comes from this sentence.',
      exampleUrl: '#',
      isCompleted: false,
      isBookmarked: true,
      currentPage: 3,
      totalPages: 5
    },
    {
      id: '2',
      word: 'Another Word',
      meaning: '다른 단어',
      example: 'Another example sentence here.',
      exampleUrl: '#',
      isCompleted: false,
      isBookmarked: true,
      currentPage: 1,
      totalPages: 1
    },
    {
      id: '3',
      word: 'Completed Word',
      meaning: '완료된 단어',
      example: 'This is a completed word example.',
      exampleUrl: '#',
      isCompleted: true,
      isBookmarked: true,
      currentPage: 2,
      totalPages: 3
    }
  ]);

  const allWordsCount = words.length;
  const unlearnedWordsCount = words.filter(word => !word.isCompleted).length;
  const learnedWordsCount = words.filter(word => word.isCompleted).length;

  const getFilteredWords = () => {
    switch (activeTab) {
      case 'all':
        return words;
      case 'unlearned':
        return words.filter(word => !word.isCompleted);
      case 'learned':
        return words.filter(word => word.isCompleted);
      default:
        return words;
    }
  };

  const handleToggleComplete = (wordId: string) => {
    setWords(prev => prev.map(word => 
      word.id === wordId 
        ? { ...word, isCompleted: !word.isCompleted }
        : word
    ));
  };

  const handleToggleBookmark = (wordId: string) => {
    setWords(prev => prev.map(word => 
      word.id === wordId 
        ? { ...word, isBookmarked: !word.isBookmarked }
        : word
    ));
  };

  const handlePageChange = (wordId: string, direction: 'prev' | 'next') => {
    setWords(prev => prev.map(word => {
      if (word.id === wordId) {
        const newPage = direction === 'prev' 
          ? Math.max(1, word.currentPage - 1)
          : Math.min(word.totalPages, word.currentPage + 1);
        return { ...word, currentPage: newPage };
      }
      return word;
    }));
  };

  const filteredWords = getFilteredWords();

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
            label={`전체 단어 (${allWordsCount})`}
            size="small"
            third={activeTab !== 'all'}
            secondary={activeTab === 'all'}
            onClick={() => setActiveTab('all')}
          />
          <Button
            label={`미학습 단어 (${unlearnedWordsCount})`}
            size="small"
            secondary={activeTab === 'unlearned'}
            third={activeTab !== 'unlearned'}
            onClick={() => setActiveTab('unlearned')}
          />
          <Button
            label={`학습 단어 (${learnedWordsCount})`}
            size="small"
            secondary={activeTab === 'learned'}
            third={activeTab !== 'learned'}
            onClick={() => setActiveTab('learned')}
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
                meaning={word.meaning}
                example={word.example}
                exampleUrl={word.exampleUrl}
                isCompleted={word.isCompleted}
                isBookmarked={word.isBookmarked}
                currentPage={word.currentPage}
                totalPages={word.totalPages}
                onToggleComplete={() => handleToggleComplete(word.id)}
                onToggleBookmark={() => handleToggleBookmark(word.id)}
                onPrev={() => handlePageChange(word.id, 'prev')}
                onNext={() => handlePageChange(word.id, 'next')}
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
