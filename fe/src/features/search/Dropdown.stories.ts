import type { Meta, StoryObj } from '@storybook/react-vite';

import { Dropdown } from "./Dropdown";

const meta = {
    title: 'Features/Dropdown',
    component: Dropdown,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
    argTypes: {},
    args: {},
} satisfies Meta<typeof Dropdown>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        items: [
            {
                label: "최신순",
                value: "latest"
            },
            {
                label: "인기순",
                value: "popular"
            },
        ]
    }
};  