import React from 'react';
import './ReportCard.css';
import BookmarkIcon from '../../assets/icons/bookmark_fill.svg?react';

export interface ReportCardProps {
  /** 문장 번호 표기 (Sentence 1, 2 ... ) */
  sentenceNumber: number;
  /** 문제 설명(프롬프트 문장) */
  description: string;
  /** 사용자가 작성한 답 */
  userAnswer: string;
  /** 실제 정답 */
  correctAnswer: string;
  /** 정답 여부 */
  isCorrect: boolean;
  /** 북마크 상태 */
  isBookmarked?: boolean;
  /** 북마크 토글 핸들러 */
  onToggleBookmark?: () => void;
  /** 오답일 때 AI 피드백 (없으면 미표시) */
  aiFeedback?: string;
}

/** 번역 결과 리포트 카드 (힌트 없음, p1 폰트 적용) */
export const ReportCard: React.FC<ReportCardProps> = ({
  sentenceNumber,
  description,
  userAnswer,
  correctAnswer,
  isCorrect,
  isBookmarked = false,
  onToggleBookmark,
  aiFeedback,
}) => {
  return (
    <div className={`rc-card ${isCorrect ? 'rc-card--success' : 'rc-card--error'}`}>
      <div className="rc-header">
        <span className="rc-title">{sentenceNumber > 0 ? `Sentence ${sentenceNumber}` : 'Title'}</span>
        <button
          type="button"
          className={`rc-bookmark ${isBookmarked ? 'is-active' : ''}`}
          onClick={onToggleBookmark}
          aria-pressed={isBookmarked}
          aria-label={isBookmarked ? '북마크 제거' : '북마크 추가'}
          title="북마크"
        >
          <BookmarkIcon className="rc-bookmark__icon" />
        </button>
      </div>

      <div className="rc-description">{description}</div>

      <div className="rc-row p1">
        <span className="rc-label">내가 작성한 답 :</span>
        <span className="rc-value">{userAnswer}</span>
      </div>

      <div className="rc-row p1">
        <span className="rc-label">실제 정답 :</span>
        <span className="rc-value">{correctAnswer}</span>
      </div>

      {!isCorrect && aiFeedback && (
        <div className="rc-feedback">
          <div className="rc-feedback__title">AI의 조언 및 첨삭</div>
          <div className="rc-feedback__content p1">{aiFeedback}</div>
        </div>
      )}
    </div>
  );
};

export default ReportCard;


