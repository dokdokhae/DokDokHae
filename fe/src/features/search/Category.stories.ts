import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';

import { Category } from './Category';

const meta = {
    title: "Search/Category",
    component: Category,
    parameters: {
        layout: 'centered',
    }, 
    tags: ['autodocs'],
    argTypes: {
        state: { control: 'radio', options: ['activated', 'deactivated', 'selected'] },
    },
    args: { onClick: fn() },
}   satisfies Meta<typeof Category>;

export default meta;
type Story = StoryObj<typeof meta>; 

export const Activated: Story = {
    args: {
        item: "카테고리",
        state: "activated",
    },
};

export const Deactivated: Story = {
    args: {
        item: "카테고리",
        state: "deactivated",
    },
};      

export const Selected: Story = {
    args: {
        item: "카테고리",
        state: "selected",
    },
};  