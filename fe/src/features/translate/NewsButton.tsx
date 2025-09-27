import React from 'react';
import './NewsButton.css';
import HeartIcon from '../../assets/icons/heart_fill.svg?react';
import LinkIcon from '../../assets/icons/link.svg?react';

export interface NewsButtonProps {
  /** 버튼 타입 */
  type: 'heart' | 'link';
  /** 클릭 핸들러 */
  onClick?: () => void;

  /** 추가 CSS 클래스 */
  className?: string;
  /** 활성화 상태 (하트 버튼만 사용) */
  isActive?: boolean;
  /** 링크 URL (링크 버튼용) */
  href?: string;
}

/** 뉴스 관련 버튼 컴포넌트 (하트, 링크) */
export const NewsButton: React.FC<NewsButtonProps> = ({
  type,
  onClick,
  className = '',
  isActive = false,
  href,
}) => {
  const getIcon = () => {
    switch (type) {
      case 'heart':
        return <HeartIcon className="news-button__icon-heart" />;
      case 'link':
        return <LinkIcon className="news-button__icon-link" />;
      default:
        return <HeartIcon className="news-button__icon-heart" />;
    }
  };

  const baseClassName = `news-button news-button--${type} ${isActive && type === 'heart' ? 'news-button--active' : ''} ${className}`;

  // 링크 버튼이고 href가 있으면 a 태그로 렌더링
  if (type === 'link' && href) {
    return (
      <a
        href={href}
        className={baseClassName}
        aria-label="링크로 이동"
        title="링크로 이동"
        target="_blank"
        rel="noopener noreferrer"
      >
        {getIcon()}
      </a>
    );
  }

  // 일반 버튼으로 렌더링
  return (
    <button
      type="button"
      className={baseClassName}
      onClick={onClick}
      aria-label={type === 'heart' ? (isActive ? '좋아요 취소' : '좋아요') : '링크로 이동'}
      title={type === 'heart' ? (isActive ? '좋아요 취소' : '좋아요') : '링크로 이동'}
      aria-pressed={type === 'heart' ? isActive : undefined}
    >
      {getIcon()}
    </button>
  );
};
