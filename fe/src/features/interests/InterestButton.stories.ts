import type { Meta, StoryObj } from '@storybook/react';
import { InterestButton } from './InterestButton';

const meta: Meta<typeof InterestButton> = {
  title: 'Features/InterestButton',
  component: InterestButton,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// 기본 상태 (선택되지 않음)
export const Default: Story = {
  args: {
    title: '경제',
    description: "금융 / 기업 / 주식",
    category: 'business',
    selected: false,
  },
};

// 선택된 상태
export const Selected: Story = {
  args: {
    title: '기술',
    description: "IT / AI / 기계",
    category: 'science-tech',
    selected: true,
  },
};

// 8개 관심사 카테고리
export const Business: Story = {
  args: {
    title: '경제',
    description: "금융 / 기업 / 주식",
    category: 'business',
    selected: false,
  },
};

export const Culture: Story = {
  args: {
    title: '연예',
    description: "드라마 / 음악 / 영화",
    category: 'culture',
    selected: false,
  },
};

export const Politics: Story = {
  args: {
    title: '정치',
    description: "정치 / 사건 / 사회 이슈",
    category: 'politics',
    selected: false,
  },
};

export const Lifestyle: Story = {
  args: {
    title: '라이프스타일',
    description: "건강 / 여행 / 패션",
    category: 'lifestyle',
    selected: false,
  },
};

export const ScienceTech: Story = {
  args: {
    title: '과학기술',
    description: "수학 / 화학 / 지구과학",
    category: 'science-tech',
    selected: false,
  },
};

export const Sports: Story = {
  args: {
    title: '스포츠',
    description: "야구 / 육상 / 올림픽",
    category: 'sports',
    selected: false,
  },
};

export const Society: Story = {
  args: {
    title: '사회',
    description: "사회 이슈 / 복지 / 교육",
    category: 'society',
    selected: false,
  },
};

export const Opinion: Story = {
  args: {
    title: '의견',
    description: "칼럼 / 사설 / 논평",
    category: 'opinion',
    selected: false,
  },
};
