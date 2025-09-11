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
    category: 'technology',
    selected: true,
  },
};

// 7개 관심사 카테고리
export const Business: Story = {
  args: {
    title: '경제',
    description: "금융 / 기업 / 주식",
    category: 'business',
    selected: false,
  },
};

export const Entertainment: Story = {
  args: {
    title: '연예',
    description: "드라마 / 음악 / 영화",
    category: 'entertainment',
    selected: false,
  },
};

export const General: Story = {
  args: {
    title: '시사',
    description: "정치 / 사건 / 사회 이슈",
    category: 'general',
    selected: false,
  },
};

export const Health: Story = {
  args: {
    title: '건강',
    description: "질병 / 감염병 / 헬스케어",
    category: 'health',
    selected: false,
  },
};

export const Science: Story = {
  args: {
    title: '과학',
    description: "수학 / 화학 / 지구과학",
    category: 'science',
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

export const Technology: Story = {
  args: {
    title: '기술',
    description: "IT / AI / 기계",
    category: 'technology',
    selected: false,
  },
};
