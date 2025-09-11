import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';

import { XLCard } from "./XLCard";

const meta = {
  title: "Features/XLCard",
  component: XLCard,
  // parameters: {

  // },
  tags: ["autodocs"],
  // argTypes: {XLCard

  // },
  args: { 
    onClick: fn(),
    onToggle: fn(),
  },
} satisfies Meta<typeof XLCard>;

export default meta;
type Story = StoryObj<typeof meta>;


export const Default: Story = {
  args: {
    id: "test",
    title: "기본 형태의 제목 영역",
    summary: "기본 형태의 요약 영역",
    category: "category",
    publishedAt: "yyyy-mm-dd",
    source: "source",
    imageUrl: "https://mdn.github.io/shared-assets/images/examples/balloon.jpg",
    isLiked: false,
  },
};

export const Liked: Story = {
  args: {
    id: "test",
    title: "기본 형태의 제목 영역",
    summary: "기본 형태의 요약 영역",
    category: "category",
    publishedAt: "yyyy-mm-dd",
    source: "source",
    imageUrl: "https://mdn.github.io/shared-assets/images/examples/balloon.jpg",
    isLiked: true,
  },
};
