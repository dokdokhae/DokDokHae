import React from 'react';
import './InterestButton.css';
import BusinessIcon from '../../assets/icons/business.svg?react';
import PoliticsIcon from '../../assets/icons/politics.svg?react';
import ScienceIcon from '../../assets/icons/science.svg?react';
import EntertainmentIcon from '../../assets/icons/entertainment.svg?react';
import SportsIcon from '../../assets/icons/sports.svg?react';
import LifestyleIcon from '../../assets/icons/lifestyle.svg?react';
import SocietyIcon from '../../assets/icons/society.svg?react';
import OpinionIcon from '../../assets/icons/opinion.svg?react';

export interface InterestButtonProps {
  /** 관심사 제목 */
  title: string;
  /** 관심사 설명 */
  description: string;
  /** 관심사 카테고리 */
  category: 'politics' | 'business' | 'science-tech' | 'culture' | 'sports' | 'lifestyle' | 'society' | 'opinion';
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
      case 'politics':
        return <PoliticsIcon />;
      case 'business':
        return <BusinessIcon />;
      case 'science-tech':
        return <ScienceIcon />;
      case 'culture':
        return <EntertainmentIcon />;
      case 'sports':
        return <SportsIcon />;
      case 'lifestyle':
        return <LifestyleIcon />;
      case 'society':
        return <SocietyIcon />;
      case 'opinion':
        return <OpinionIcon />;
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
