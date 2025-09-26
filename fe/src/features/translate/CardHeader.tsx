import React from 'react';
import BookmarkIcon from '../../assets/icons/bookmark_fill.svg?react';
import InfoIcon from '../../assets/icons/info.svg?react';
import SpeakerIcon from '../../assets/icons/speaker.svg?react';

export interface CardHeaderProps {
  type: 'title' | 'sentence';
  sentenceNumber?: number;
  isBookmarked: boolean;
  showHint: boolean;
  onSpeakerClick: () => void;
  onToggleBookmark?: () => void;
  onHintClick: () => void;
}

export const CardHeader: React.FC<CardHeaderProps> = ({
  type,
  sentenceNumber,
  isBookmarked,
  showHint,
  onSpeakerClick,
  onToggleBookmark,
  onHintClick,
}) => {
  const getLabel = () => (type === 'title' ? 'Title' : `Sentence ${sentenceNumber || 'n'}`);

  return (
    <div className="tc-header">
      <span className="tc-label">{getLabel()}</span>

      <button
        type="button"
        className="tc-speaker-btn"
        onClick={onSpeakerClick}
        aria-label="듣기"
        title="듣기"
      >
        <SpeakerIcon className="tc-speaker-icon" />
      </button>

      <button
        type="button"
        className={`tc-info-btn ${showHint ? 'tc-info-btn--active' : ''}`}
        onClick={onHintClick}
        aria-label={`${type} 문법 힌트`}
        title={showHint ? '문법 힌트 숨기기' : '문법 힌트 보기'}
      >
        <InfoIcon className="tc-info-icon" />
      </button>

      <div className="tc-header-right">
        <button
          type="button"
          className={`tc-bookmark ${isBookmarked ? 'is-active' : ''}`}
          onClick={onToggleBookmark}
          aria-pressed={isBookmarked}
          aria-label={isBookmarked ? '북마크 제거' : '북마크 추가'}
          title="북마크"
        >
          <BookmarkIcon className="tc-bookmark__icon" />
        </button>
      </div>
    </div>
  );
};
