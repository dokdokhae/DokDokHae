import type { Meta, StoryObj } from '@storybook/react';
import { NewsButton } from './NewsButton';

const meta: Meta<typeof NewsButton> = {
  title: 'Features/NewsButton',
  component: NewsButton,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: '뉴스 관련 액션을 위한 원형 버튼 컴포넌트입니다. 하트(좋아요)와 링크(복사) 두 가지 타입을 제공합니다.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['heart', 'link'],
      description: '버튼 타입',
    },
    isActive: {
      control: 'boolean',
      description: '활성화 상태 (하트 버튼만)',
    },
    href: {
      control: 'text',
      description: '링크 URL (링크 버튼용)',
    },
    onClick: { action: 'clicked' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// 하트 버튼 (기본)
export const HeartButton: Story = {
  args: {
    type: 'heart',
    isActive: false,
  },
};

// 하트 버튼 (활성화됨)
export const HeartButtonActive: Story = {
  args: {
    type: 'heart',
    isActive: true,
  },
};

// 링크 버튼 (하이퍼링크)
export const LinkButton: Story = {
  args: {
    type: 'link',
    href: 'https://example.com',
  },
};
