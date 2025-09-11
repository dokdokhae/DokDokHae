import React, { useState } from 'react';
import './VocabularyCard.css';
import BookmarkIcon from '../../assets/icons/bookmark_fill.svg?react';

export interface VocabularyCardProps {
  /** 단어 */
  word: string;
  /** 단어 뜻 (토글로 표시/가림) */
  meaning: string;
  /** 예문 */
  example: string;
  /** 예문 원문 링크 */
  exampleUrl: string;
  /** 완료 여부 (좌측 바 색상 및 체크박스 스타일 반영) */
  isCompleted?: boolean;
  /** 북마크 여부 */
  isBookmarked?: boolean;
  /** 페이지 정보 */
  currentPage?: number;
  totalPages?: number;
  /** 인터랙션 핸들러들 */
  onToggleComplete?: () => void;
  onToggleBookmark?: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  /** 최초 렌더에서 뜻을 보일지 여부(기본 가림) */
  defaultShowMeaning?: boolean;
}

export const VocabularyCard: React.FC<VocabularyCardProps> = ({
  word,
  meaning,
  example,
  exampleUrl,
  isCompleted = false,
  isBookmarked = false,
  currentPage = 1,
  totalPages = 5,
  onToggleComplete,
  onToggleBookmark,
  onPrev,
  onNext,
  defaultShowMeaning = false,
}) => {
  const [showMeaning, setShowMeaning] = useState(defaultShowMeaning);

  const handleToggleMeaning = () => setShowMeaning((s) => !s);

  return (
    <div>
      {/* 실제 카드 (1266px) */}
      <div className={`vc-card ${isCompleted ? 'is-completed' : ''}`}>
        {/* 헤더 줄: 체크박스 / 단어 / 뜻-토글 / 북마크 */}
        <div className="vc-header">
          {/* 커스텀 체크박스 */}
          <button
            type="button"
            className={`vc-checkbox ${isCompleted ? 'is-checked' : ''}`}
            aria-pressed={isCompleted}
            aria-label={isCompleted ? '학습 완료 해제' : '학습 완료 처리'}
            onClick={onToggleComplete}
          >
            <span className="vc-checkbox__box">
              <svg
                className="vc-checkbox__check"
                viewBox="0 0 16 16"
                aria-hidden="true"
              >
                <path
                  d="M4 8.5L6.8 11.3L12 5.8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </button>

          {/* 단어 (32px bold, ml 25px) */}
          <div className="vc-word">{word}</div>

          {/* 단어 뜻 토글 (24px bold, mr 25px) */}
          <button
            type="button"
            className={`vc-meaning ${showMeaning ? 'is-open' : ''}`}
            onClick={handleToggleMeaning}
            aria-expanded={showMeaning}
          >
            {showMeaning ? meaning : '뜻 보기'}
          </button>

          {/* 북마크 (SVG 아이콘, 24x24) */}
          <button
            type="button"
            className={`vc-bookmark ${isBookmarked ? 'is-active' : ''}`}
            aria-pressed={isBookmarked}
            aria-label={isBookmarked ? '북마크 제거' : '북마크 추가'}
            onClick={onToggleBookmark}
            title="북마크"
          >
            <BookmarkIcon className="vc-bookmark__icon" />
          </button>
        </div>

        {/* 예문/페이지 줄 (배경 #fff) */}
        <div className="vc-example-row">
          <a
            className="vc-example"
            href={exampleUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="원문 링크로 이동"
          >
            "{example}"
          </a>

          {/* 페이지네이션 */}
          <div className="vc-pagination" aria-label="페이지 이동">
            <button
              type="button"
              className="vc-page-btn"
              onClick={onPrev}
              disabled={currentPage <= 1}
              aria-label="이전"
              title="이전"
            >
              <span aria-hidden="true">‹</span>
            </button>
            <span className="vc-page-info">
              {currentPage}/{totalPages}
            </span>
            <button
              type="button"
              className="vc-page-btn"
              onClick={onNext}
              disabled={currentPage >= totalPages}
              aria-label="다음"
              title="다음"
            >
              <span aria-hidden="true">›</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};