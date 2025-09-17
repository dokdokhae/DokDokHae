import type { Meta, StoryObj } from '@storybook/react-vite';
import { StorageItem } from "./StorageItem";

const meta = {
  title: "Features/StorageItem",
  component: StorageItem,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {},
  args: {},
} satisfies Meta<typeof StorageItem>;

export default meta;
type Story = StoryObj<typeof meta>;


export const Done: Story = {
  args: {
    isFull: true
  },
};

export const InProgress: Story = {
  args: {
    isFull: false,
    storage: 800,
  },
};


