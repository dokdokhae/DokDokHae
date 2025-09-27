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
          '레포트 화면 우하단 플로팅 버튼으로 여는 스피킹 위젯입니다. 아래 스토리는 녹음 전/중/후 상태를 순서대로 시뮬레이션합니다.',
      },
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const BeforeRecording: Story = {
  name: '녹음 전',
  args: { articleId: 'storybook-demo', initialOpen: true },
};

export const AfterRecording: Story = {
  name: '녹음 후(목 데이터)',
  args: {
    articleId: 'storybook-demo',
    initialOpen: true,
    mockAfter: {
      audioUrl: 'data:audio/webm;base64,AAAA',
      transcription: 'The article is about Alexander Isak transferring to Liverpool.',
      feedback:
        '핵심 내용을 잘 짚었습니다. 시간 표현과 관사의 사용을 조금 더 자연스럽게 다듬어 보세요.',
    },
  },
};


