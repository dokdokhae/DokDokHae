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
    author: "source",
    isLike: false,
  },
};

export const Liked: Story = {
  args: {
    articleId: 1,
    title: "기본 형태의 제목 영역",
    category: "category",
    publishedAt: "yyyy-mm-dd",
    author: "source",
    isLike: true,
  },
};

export const WithImage: Story = {
  args: {
    articleId: 33,
    title: "기본 형태의 제목 영역",
    category: "category",
    publishedAt: "yyyy-mm-dd",
    urlToImage: "https://mdn.github.io/shared-assets/images/examples/balloon.jpg",
    author: "source",
    isLike: false,
  },
};