import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';

import { MypageButton } from "./MypageButton";

const meta = {
  title: "Features/MypageButton",
  component: MypageButton,
  // parameters: {

  // },
  tags: ["autodocs"],
  // argTypes: {XLCard

  // },
  args: { 
    onClick: fn()
  },
} satisfies Meta<typeof MypageButton>;

export default meta;
type Story = StoryObj<typeof meta>;


export const Favorite: Story = {
  args: {
    type: "favorite"
  },
};

export const Vocab: Story = {
  args: {
    type: "vocab"
  },
};

export const History: Story = {
  args: {
    type: "history"
  },
};
