import React from 'react';
import './NewsVoca.css';
import BookmarkIcon from '../../assets/icons/bookmark_fill.svg?react';
import { searchWords, type WordInterpretResponse } from '../../services/api/word';
import type { NewsToken } from './news';

export interface NewsVocaProps {
  top: number;
  left: number;
  token: NewsToken;
  sentence: string;
  isScrapped?: boolean; 
  onScrap: () => void;
  onClose: () => void;
}

export const NewsVoca: React.FC<NewsVocaProps> = ({
  top,
  left,
  token,
  sentence,
  isScrapped = false,
  onScrap,
  onClose,
}) => {
  const [result, setResult] = React.useState<WordInterpretResponse | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    let mounted = true;
    setIsLoading(true);
    (async () => {
      try {
        const data = await searchWords(token.lemma, sentence);
        if (!mounted) return;
        setResult(data);
      } catch (_) {
        if (!mounted) return;
        setResult(null);
      } finally {
        if (mounted) {
          setIsLoading(false);
        }
      }
    })();
    return () => {
      mounted = false;
    };
  }, [token.lemma, sentence]);

  const wordData = {
    lemma: token.lemma,
    meanings: result?.meaning ? [result.meaning] : [],
    partOfSpeech: result?.pos,
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="news-voca__loading">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="news-voca__loading-dot"
              style={{ animationDelay: `${i * 0.2}s` }}
            />
          ))}
          <style>
            {`
              @keyframes bounce-voca {
                0%, 80%, 100% { transform: translateY(0); }
                40% { transform: translateY(-10px); }
              }
              .news-voca__loading {
                display: flex;
                gap: 8px;
                min-height: 100px;
                align-items: center;
                justify-content: center;
              }
              .news-voca__loading-dot {
                display: inline-block;
                width: 8px;
                height: 8px;
                border-radius: 50%;
                background: var(--color-primary-500);
                animation: bounce-voca 1s infinite;
              }
            `}
          </style>
        </div>
      );
    }

    return (
      <>
        {/* 품사 */}
        {wordData.partOfSpeech && (
          <div className="news-voca__part-of-speech">
            <span className="news-voca__pos-label">{wordData.partOfSpeech}</span>
          </div>
        )}

        {/* 뜻 */}
        <div className="news-voca__meanings">
          {wordData.meanings.length > 0 ? (
            wordData.meanings.map((meaning, index) => (
              <div key={index} className="news-voca__meaning-item">
                <span className="news-voca__meaning-number">{index + 1}.</span>
                <span className="news-voca__meaning-text">{meaning}</span>
              </div>
            ))
          ) : (
            <div className="news-voca__meaning-item">
              <span className="news-voca__meaning-text">뜻을 찾을 수 없습니다.</span>
            </div>
          )}
        </div>
      </>
    );
  };

  return (
    <div className="news-voca" style={{ top, left }}>
      <div className="news-voca__header">
        <h4 className="news-voca__lemma">{wordData.lemma}</h4>
        <div className="news-voca__actions">
          <button
            type="button"
            className={`news-voca__scrap-btn ${isScrapped ? 'is-active' : ''}`}
            onClick={onScrap}
            title={isScrapped ? '스크랩 취소' : '단어장에 추가'}
            aria-pressed={isScrapped}
          >
            <BookmarkIcon />
          </button>
          <button
            type="button"
            className="news-voca__close-btn"
            onClick={onClose}
            title="닫기"
            aria-label="닫기"
          >
            &times;
          </button>
        </div>
      </div>

      {renderContent()}
    </div>
  );
};