import type { Meta, StoryObj } from '@storybook/react-vite';

import { CategoryGroup } from './CategoryGroup';

const meta = {
    title: 'Features/CategoryGroup',
    component: CategoryGroup,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
    argTypes: {},
    args: {},
} satisfies Meta<typeof CategoryGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        categoryStates: [
            { item: "Politics", state: "selected" },
            { item: "Business", state: "selected" },
            { item: "Science & Tech", state: "activated" },
            { item: "Culture", state: "activated" },
            { item: "Sports", state: "activated" },
            { item: "Lifestyle", state: "activated" },
            { item: "Society", state: "activated" },
            { item: "Opinion", state: "deactivated" },
        ],
        onSelect: (item: string) => { 
            // You can add custom logic here if needed
            console.log(`Selected category: ${item}`);
        }
    }
};