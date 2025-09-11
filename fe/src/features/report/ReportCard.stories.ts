import type { Meta, StoryObj } from '@storybook/react';
import { ReportCard } from './ReportCard';

const meta: Meta<typeof ReportCard> = {
  title: 'Features/ReportCard',
  component: ReportCard,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          '번역 결과를 보여주는 리포트 카드입니다. 힌트는 없으며, 정답/오답 상태와 북마크, 오답 시 AI 피드백을 표시합니다.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    sentenceNumber: { control: 'number', description: '문장 번호' },
    description: { control: 'text', description: '문제 설명' },
    userAnswer: { control: 'text', description: '사용자 답변' },
    correctAnswer: { control: 'text', description: '정답' },
    isCorrect: { control: 'boolean', description: '정답 여부' },
    isBookmarked: { control: 'boolean', description: '북마크 상태' },
    aiFeedback: { control: 'text', description: 'AI 피드백 (오답 시)' },
    onToggleBookmark: { action: 'bookmark toggled' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const sampleDesc = "Choose the word that best completes the sentence: 'I need to _____ my homework before dinner.'";

export const Correct: Story = {
  args: {
    sentenceNumber: 1,
    description: sampleDesc,
    userAnswer: 'study',
    correctAnswer: 'finish',
    isCorrect: true,
    isBookmarked: false,
  },
};

export const Incorrect: Story = {
  args: {
    sentenceNumber: 2,
    description: sampleDesc,
    userAnswer: 'study',
    correctAnswer: 'finish',
    isCorrect: false,
    isBookmarked: true,
    aiFeedback:
      '동사는 finish가 적절합니다. study는 “공부하다”의 의미로 문맥상 과제 완료를 나타내지 않습니다.',
  },
};


