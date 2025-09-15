import type { Meta, StoryObj } from '@storybook/react';
import { ProblemCard } from './ProblemCard';

const meta: Meta<typeof ProblemCard> = {
  title: 'Features/ProblemCard',
  component: ProblemCard,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          '시험 문제 카드. 1~10번, 항상 4지선다 중 하나를 선택하는 객관식 카드입니다.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    questionNumber: { control: { type: 'number', min: 1, max: 10, step: 1 } },
    prompt: { control: 'text' },
    options: { control: 'object' },
    selectedOptionIndex: { control: { type: 'number', min: -1, max: 3, step: 1 } },
    onChange: { action: 'changed' },
    disabled: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const samplePrompt = "Choose the word that best completes the sentence: 'I need to _____ my homework before dinner.'";
const sampleOptions = ['finish', 'take', 'make', 'do'] as [string, string, string, string];

export const Default: Story = {
  args: {
    questionNumber: 1,
    prompt: samplePrompt,
    options: sampleOptions,
    selectedOptionIndex: -1,
    disabled: false,
  },
};

export const Selected: Story = {
  args: {
    questionNumber: 2,
    prompt: samplePrompt,
    options: sampleOptions,
    selectedOptionIndex: 0,
    disabled: false,
  },
};

export const Disabled: Story = {
  args: {
    questionNumber: 3,
    prompt: samplePrompt,
    options: sampleOptions,
    selectedOptionIndex: 2,
    disabled: true,
  },
};


