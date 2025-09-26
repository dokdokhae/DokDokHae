import type { Meta, StoryObj } from '@storybook/react';
import { Speaking } from './Speaking';

const meta: Meta<typeof Speaking> = {
  title: 'Features/Report/Speaking',
  component: Speaking,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          '레포트 화면 우하단 플로팅 버튼으로 여는 스피킹 위젯 UI 목업입니다. 최초 진입 시 영어 안내 멘트가 표시되고, 1회 녹음 후 AI 피드백을 채팅 형식으로 보여줍니다. (백엔드 미연동)',
      },
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    articleId: 'storybook-demo',
  },
};

export const AlreadyAnswered: Story = {
  args: {
    articleId: 'storybook-demo-used',
    mockInitialAnswered: true,
    mockInitialTranscript:
      "It was about the main trends in renewable energy adoption and government's incentives.",
    mockInitialAiFeedback:
      'Clear summary. Suggestion: add a concrete example from the article to strengthen your point.',
  },
};


