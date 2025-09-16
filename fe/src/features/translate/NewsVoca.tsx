import React from 'react';
import './NewsVoca.css';
import BookmarkIcon from '../../assets/icons/bookmark_fill.svg?react';
import type { NewsToken } from './news';

export interface NewsVocaProps {
  top: number;
  left: number;
  token: NewsToken;
  isScrapped?: boolean;
  onScrap: () => void;
  onClose: () => void;
}

export const NewsVoca: React.FC<NewsVocaProps> = ({
  top,
  left,
  token,
  isScrapped = false,
  onScrap,
  onClose,
}) => {

  // news.ts의 토큰 데이터를 활용하여 단어 정보 생성
  const wordData = {
    lemma: token.lemma,
    meanings: ['뜻'], // 일단 "뜻"으로 표시
    partOfSpeech: token.dep_tag || 'unknown' // dep_tag를 품사로 사용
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

      {/* 품사 */}
      <div className="news-voca__part-of-speech">
        <span className="news-voca__pos-label">{wordData.partOfSpeech}</span>
      </div>

      {/* 뜻 */}
      <div className="news-voca__meanings">
        {wordData.meanings.map((meaning, index) => (
          <div key={index} className="news-voca__meaning-item">
            <span className="news-voca__meaning-number">{index + 1}.</span>
            <span className="news-voca__meaning-text">{meaning}</span>
          </div>
        ))}
      </div>
    </div>
  );
};