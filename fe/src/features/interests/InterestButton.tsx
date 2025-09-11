import React from 'react';
import './InterestButton.css';
import BusinessIcon from '../../assets/icons/business.svg?react';
import EntertainmentIcon from '../../assets/icons/entertainment.svg?react';
import GeneralIcon from '../../assets/icons/general.svg?react';
import HealthIcon from '../../assets/icons/health.svg?react';
import SportsIcon from '../../assets/icons/sports.svg?react';
import ScienceIcon from '../../assets/icons/science.svg?react';
import TechnologyIcon from '../../assets/icons/technology.svg?react';

export interface InterestButtonProps {
  /** 관심사 제목 */
  title: string;
  /** 관심사 설명 */
  description: string;
  /** 관심사 카테고리 */
  category: 'business' | 'entertainment' | 'general' | 'health' | 'sports' | 'science' | 'technology';
  /** 선택된 상태 */
  selected?: boolean;
  /** 클릭 핸들러 */
  onClick?: () => void;
}

/** 관심사 선택 버튼 컴포넌트 */
export const InterestButton: React.FC<InterestButtonProps> = ({
  title,
  description,
  category,
  selected = false,
  onClick,
}) => {
  const getIcon = () => {
    switch (category) {
      case 'business':
        return <BusinessIcon />;
      case 'entertainment':
        return <EntertainmentIcon />;
      case 'general':
        return <GeneralIcon />;
      case 'health':
        return <HealthIcon />;
      case 'sports':
        return <SportsIcon />;
      case 'science':
        return <ScienceIcon />;
      case 'technology':
        return <TechnologyIcon />;
      default:
        return <BusinessIcon />;
    }
  };

  return (
    <button
      type="button"
      className={`interest-button ${selected ? 'interest-button--selected' : 'interest-button--default'}`}
      onClick={onClick}
      aria-pressed={selected}
      aria-label={`${title} 관심사 ${selected ? '선택됨' : '선택'}`}
    >
      <div className="interest-button__content">
        <div className="interest-button__header">
          <div className="interest-button__icon">{getIcon()}</div>
          <h3 className="interest-button__title">{title}</h3>
        </div>
        <p className="interest-button__description">{description}</p>
      </div>
    </button>
  );
};
