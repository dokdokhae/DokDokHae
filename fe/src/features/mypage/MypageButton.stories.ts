import type { Meta, StoryObj } from '@storybook/react-vite';

import { MypageButton } from "./MypageButton";

const meta = {
  title: "Features/MypageButton",
  component: MypageButton,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  // argTypes: {XLCard

  // },
  args: { 
    // onClick: fn()
  },
} satisfies Meta<typeof MypageButton>;

export default meta;
type Story = StoryObj<typeof meta>;


export const Favorite: Story = {
  args: {
    type: "likes"
  },
};

export const Vocab: Story = {
  args: {
    type: "vocabulary"
  },
};

export const History: Story = {
  args: {
    type: "history"
  },
};


export const Saves: Story = {
  args: {
    type: "saves"
  },
};
