import type { Meta, StoryObj } from '@storybook/react-vite';

import { XLCard } from "./XLCard";

const meta = {
  title: "Features/XLCard",
  component: XLCard,
  parameters: {
    layout:"autofit",
  },
  tags: ["autodocs"],
  argTypes: {},
  args: {},
} satisfies Meta<typeof XLCard>;

export default meta;
type Story = StoryObj<typeof meta>;


export const Default: Story = {
  args: {
    articleId: 123,
    title: "기본 형태의 제목 영역",
    description: "기본 형태의 요약 영역",
    category: "category",
    publishedAt: "yyyy-mm-dd",
    author: "source",
    isLike: false,
  },
};

export const Liked: Story = {
  args: {
    articleId: 23,
    title: "기본 형태의 제목 영역",
    description: "기본 형태의 요약 영역",
    category: "category",
    publishedAt: "yyyy-mm-dd",
    author: "source",
    isLike: false,
  },
};

export const WithImage: Story = {
  args: {
    articleId: 33, 
    title: "기본 형태의 제목 영역",
    description: "기본 형태의 요약 영역",   
    category: "category", 
    publishedAt: "yyyy-mm-dd",  
    urlToImage: "https://mdn.github.io/shared-assets/images/examples/balloon.jpg",
    author: "source",
    isLike: false,
  },
};