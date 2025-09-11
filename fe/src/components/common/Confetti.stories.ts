import type { Meta, StoryObj } from '@storybook/react';
import { Confetti } from './Confetti';

const meta: Meta<typeof Confetti> = {
  title: 'Common/Confetti',
  component: Confetti,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: '특정 이벤트 완료 시 폭죽 효과를 보여주는 컴포넌트입니다. 시험 완료, 세팅 완료, 경험치 획득 등의 순간에 사용됩니다.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    show: {
      control: 'boolean',
      description: '폭죽 효과를 보여줄지 여부',
    },
    numberOfPieces: {
      control: { type: 'range', min: 50, max: 500, step: 50 },
      description: '폭죽 개수',
    },
    gravity: {
      control: { type: 'range', min: 0.1, max: 1, step: 0.1 },
      description: '중력 (높을수록 빠르게 떨어짐)',
    },
    colors: {
      control: 'object',
      description: '폭죽 색상 배열',
    },
    onComplete: { action: 'completed' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

  export const Default: Story = {
    args: {
      show: true,
      numberOfPieces: 200,
      gravity: 0.3,
    },
  };