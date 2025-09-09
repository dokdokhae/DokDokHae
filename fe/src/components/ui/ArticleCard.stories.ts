import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';

import { ArticleCard } from "./ArticleCard";

const meta = {
  title: "Example/ArticleCard",
  component: ArticleCard,
  // parameters: {

  // },
  tags: ["autodocs"],
  // argTypes: {

  // },
  args: { onClick: fn()},
} satisfies Meta<typeof ArticleCard>;

export default meta;
type Story = StoryObj<typeof meta>;


export const Primary: Story = {
  args: {
    id: "test",
    title: "기본 형태의 제목 영역",
    summary: "기본 형태의 요약 영역",
    category: "business",
    publishedAt: "2025-09-09",
    source: "신문사",
    isLiked: true,

  },
};
