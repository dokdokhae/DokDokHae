import type { Meta, StoryObj } from '@storybook/react';
import { VocabularyCard } from './VocabularyCard';

const meta: Meta<typeof VocabularyCard> = {
  title: 'Features/VocabularyCard',
  component: VocabularyCard,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    onToggleComplete: { action: 'onToggleComplete' },
    onToggleBookmark: { action: 'onToggleBookmark' },
    onPrev: { action: 'onPrev' },
    onNext: { action: 'onNext' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Incomplete: Story = {
  args: {
    word: 'Word',
    meaning: '단어',
    example: 'This word comes from this sentence.',
    exampleUrl: 'https://example.com/source',
    isCompleted: false,
    isBookmarked: true,
    currentPage: 1,
    totalPages: 5,
    defaultShowMeaning: false,
  },
};

export const Completed: Story = {
  args: {
    word: 'Word',
    meaning: '단어',
    example: 'This word comes from this sentence.',
    exampleUrl: 'https://example.com/source',
    isCompleted: true,
    isBookmarked: true,
    currentPage: 1,
    totalPages: 5,
    defaultShowMeaning: true,
  },
};

export const MiddlePage: Story = {
  args: {
    word: 'Word',
    meaning: '단어',
    example: 'This word comes from this sentence.',
    exampleUrl: 'https://example.com/source',
    isCompleted: true,
    isBookmarked: true,
    currentPage: 3,
    totalPages: 5,
    defaultShowMeaning: true,
  },
};

export const LastPage: Story = {
  args: {
    word: 'Word',
    meaning: '단어',
    example: 'This word comes from this sentence.',
    exampleUrl: 'https://example.com/source',
    isCompleted: true,
    isBookmarked: true,
    currentPage: 5,
    totalPages: 5,
    defaultShowMeaning: true,
  },
};