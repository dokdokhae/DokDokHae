import React from 'react';
import './NewsVoca.css';
import BookmarkIcon from '../../assets/icons/bookmark_fill.svg?react';
import type { WordInterpretResponse } from '../../services/api/word';
import type { NewsToken } from './news';
import SpeakerIcon from '../../assets/icons/speaker.svg?react';
import { getAudioWord } from '../../services/api/article';

export interface NewsVocaProps {
  top: number;
  left: number;
  token: NewsToken;
  wordData?: WordInterpretResponse | null; // API 결과를 직접 받음
  isLoading?: boolean; // 로딩 상태도 받음
  isScrapped?: boolean; 
  onScrap: () => void;
  onClose: () => void;
  /** 추가 동작이 필요하면 넘겨주세요 (옵션) */
  onSpeakerClick?: () => void;
}

export const NewsVoca: React.FC<NewsVocaProps> = ({
  top,
  left,
  token,
  wordData: apiWordData,
  isLoading = false,
  isScrapped = false,
  onScrap,
  onClose,
  onSpeakerClick,
}) => {
  const wordData = {
    lemma: token.lemma,
    meanings: apiWordData?.meaning ? [apiWordData.meaning] : [],
    partOfSpeech: apiWordData?.pos,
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
        <div className="news-voca__header-left">
        <h4 className="news-voca__lemma">{wordData.lemma}</h4>
        <button
        type="button"
        className="vc-speaker-btn"
        onClick={async () => {
          try {
            const text = (token.lemma || '').trim();
            if (!text) return;
            const blob = await getAudioWord({ text });
            const url = URL.createObjectURL(blob);
            const audio = new Audio();
            audio.src = url;
            audio.hidden = true;
            await audio.play();
          } catch (e) {
            alert('오류: ' + (e as any)?.message);
          }
          onSpeakerClick?.();
        }}
        aria-label="듣기"
        title="듣기"
      >
        <SpeakerIcon className="vc-speaker-icon" />
      </button>
      </div>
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