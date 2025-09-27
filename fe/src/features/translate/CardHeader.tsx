import React from 'react';
import BookmarkIcon from '../../assets/icons/bookmark_fill.svg?react';
import InfoIcon from '../../assets/icons/info.svg?react';
import SpeakerIcon from '../../assets/icons/speaker.svg?react';
import StopIcon from '../../assets/icons/stop.svg?react';
import { getAudioSentence } from '../../services/api/article';

export interface CardHeaderProps {
  type: 'title' | 'sentence';
  sentenceNumber?: number;
  isBookmarked: boolean;
  showHint: boolean;
  /** 원문 텍스트 (TTS에 사용) */
  originalText?: string;
  /** 추가 동작이 필요하면 넘겨주세요 (옵션) */
  onSpeakerClick?: () => void;
  /** 문장 재생 상태 (sentence에서만 사용) */
  isPlaying?: boolean;
  /** 문장 재생 토글 (sentence에서만 사용) */
  onTogglePlay?: () => void;
  onToggleBookmark?: () => void;
  onHintClick: () => void;
}

export const CardHeader: React.FC<CardHeaderProps> = ({
  type,
  sentenceNumber,
  isBookmarked,
  showHint,
  originalText,
  onSpeakerClick,
  isPlaying = false,
  onTogglePlay,
  onToggleBookmark,
  onHintClick,
}) => {
  const getLabel = () => (type === 'title' ? 'Title' : `Sentence ${sentenceNumber || 'n'}`);

  const handleSpeakerClick = async () => {
    try {
      const text = (originalText || '').trim();
      if (!text) return;
      // 문장 카드인 경우 상위 제어에 위임(토글)
      if (type === 'sentence' && onTogglePlay) {
        onTogglePlay();
      } else {
        const blob = await getAudioSentence({ text });
        const url = URL.createObjectURL(blob);
        const audio = new Audio();
        audio.src = url;
        audio.hidden = true;
        await audio.play();
      }
    } catch (e) {
      alert('오류: ' + (e as any)?.message);
    }
    onSpeakerClick?.();
  };

  return (
    <div className="tc-header">
      <span className="tc-label">{getLabel()}</span>

      <button
        type="button"
        className="tc-speaker-btn"
        onClick={handleSpeakerClick}
        aria-label="듣기"
        title="듣기"
      >
        {type === 'sentence' && isPlaying ? (
          <StopIcon className="tc-speaker-icon" />
        ) : (
          <SpeakerIcon className="tc-speaker-icon" />
        )}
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
