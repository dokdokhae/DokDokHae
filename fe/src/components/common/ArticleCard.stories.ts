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
    id: "test",
    title: "기본 형태의 제목 영역",
    category: "category",
    publishedAt: "yyyy-mm-dd",
    source: "source",
    isLiked: false,
  },
};

export const Liked: Story = {
  args: {
    id: "test",
    title: "기본 형태의 제목 영역",
    category: "category",
    publishedAt: "yyyy-mm-dd",
    source: "source",
    isLiked: true,
  },
};

export const WithImage: Story = {
  args: {
    id: "test",
    title: "기본 형태의 제목 영역",
    category: "category",
    publishedAt: "yyyy-mm-dd",
    imageUrl: "https://mdn.github.io/shared-assets/images/examples/balloon.jpg",
    source: "source",
    isLiked: false,
  },
};