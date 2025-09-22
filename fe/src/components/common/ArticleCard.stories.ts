import type { Meta, StoryObj } from '@storybook/react-vite';

import { ArticleCard } from "./ArticleCard";

const meta = {
  title: "Common/ArticleCard",
  component: ArticleCard,
  parameters: {
    layout:"centered",
  },
  tags: ["autodocs"],
  argTypes: {},
  args: {},
} satisfies Meta<typeof ArticleCard>;

export default meta;
type Story = StoryObj<typeof meta>;


export const Default: Story = {
  args: {
    articleId: 123,
    title: "기본 형태의 제목 영역",
    category: "category",
    publishedAt: "yyyy-mm-dd",
    articleLike: false,
  },
};

export const Liked: Story = {
  args: {
    articleId: 1,
    title: "기본 형태의 제목 영역",
    category: "category",
    publishedAt: "yyyy-mm-dd",
    articleLike: true,
  },
};

export const WithImage: Story = {
  args: {
    articleId: 33,
    title: "기본 형태의 제목 영역",
    category: "category",
    publishedAt: "yyyy-mm-dd",
    urlToImage: "https://placehold.co/400x266",
    articleLike: false,
  },
};