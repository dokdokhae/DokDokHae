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
    category: "Opinion",
    publishedAt: "yyyy-mm-dd",
    articleLike: false,
    articleRead: true,
  },
};

export const Liked: Story = {
  args: {
    articleId: 23,
    title: "기본 형태의 제목 영역",
    description: "기본 형태의 요약 영역",
    category: "Opinion",
    publishedAt: "yyyy-mm-dd",
    articleLike: true,
    articleRead: true,
  },
};

export const WithImage: Story = {
  args: {
    articleId: 33, 
    title: "기본 형태의 제목 영역",
    description: "기본 형태의 요약 영역",   
    category: "Opinion", 
    publishedAt: "yyyy-mm-dd",  
    urlToImage: "https://placehold.co/640x426",
    articleLike: false,
    articleRead: true,
  },
};