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
            { item: "News & Politics", state: "selected" },
            { item: "Business & Economy", state: "activated" },
            { item: "Science & Technology", state: "deactivated" },
            { item: "Culture & Arts", state: "deactivated" },
            { item: "Sports", state: "deactivated" },
            { item: "Lifestyle & Health", state: "deactivated" },
            { item: "Society", state: "deactivated" },
            { item: "Opinion", state: "deactivated" },
        ],
        onSelect: (item: string) => {
            // You can add custom logic here if needed
            console.log(`Selected category: ${item}`);
        }
    }
};