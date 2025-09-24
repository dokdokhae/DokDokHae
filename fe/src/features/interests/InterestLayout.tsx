import React, { useState } from 'react';
import { InterestButton } from './InterestButton';
import './InterestLayout.css';

export interface InterestData {
  id: string;
  title: string;
  description: string;
  category: 'News & Politics' | 'Business & Economy' | 'Science & Technology' | 'Culture & Arts' | 'Sports' | 'Lifestyle & Health' | 'Society' | 'Opinion';
}

const interestData: InterestData[] = [
  {
    id: 'politics',
    title: '정치',
    description: '정치 / 정책 / 선거',
    category: 'News & Politics'
  },
  {
    id: 'business',
    title: '경제',
    description: '금융 / 기업 / 주식',
    category: 'Business & Economy'  
  },
  {
    id: 'science-tech',
    title: '과학 & 기술',
    description: 'IT / AI / 우주과학',
    category: 'Science & Technology'
  },
  {
    id: 'culture',
    title: '문화',
    description: '드라마 / 음악 / 영화',
    category: 'Culture & Arts'
  },
  {
    id: 'sports',
    title: '스포츠',
    description: '축구 / 야구 / 육상',
    category: 'Sports'
  },
  {
    id: 'lifestyle',
    title: '라이프스타일',
    description: '패션 / 여행 / 음식',
    category: 'Lifestyle & Health'
  },
  {
    id: 'society',
    title: '사회',
    description: '교육 / 환경 / 복지',
    category: 'Society'
  },
  {
    id: 'opinion',
    title: '의견',
    description: '칼럼 / 사설 / 분석',
    category: 'Opinion'
  }
];

export interface InterestLayoutProps {
  onInterestChange?: (selectedInterests: string[]) => void;
}

export const InterestLayout: React.FC<InterestLayoutProps> = ({ onInterestChange }) => {
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);

  const handleInterestClick = (interestId: string) => {
    setSelectedInterests(prev => {
      const newSelected = prev.includes(interestId)
        ? prev.filter(id => id !== interestId)
        : [...prev, interestId];
      
      onInterestChange?.(newSelected);
      return newSelected;
    });
  };

  return (
    <div className="interest-layout">
      <div className="interest-layout__container">
        <div className="interest-layout__scroll">
          {interestData.map((interest) => (
            <InterestButton
              key={interest.id}
              title={interest.title}
              description={interest.description}
              category={interest.category}
              selected={selectedInterests.includes(interest.category)}
              onClick={() => handleInterestClick(interest.category)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
