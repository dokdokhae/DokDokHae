import type { Meta, StoryObj } from '@storybook/react-vite';
import { ProgressBar } from './ProgressBar';

const meta = {
  title: 'Common/ProgressBar',
  component: ProgressBar,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    value: { control: { type: 'range', min: 0, max: 100, step: 1 } },
    height: { control: { type: 'number', min: 4, max: 24, step: 1 } },
    rounded: { control: 'boolean' },
    tone: { control: { type: 'radio' }, options: ['primary', 'secondary'] },
  },
} satisfies Meta<typeof ProgressBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    value: 30,
    topLeftLabel: '진행률',
    topRightLabel: '3 / 10',
    height: 8,
    rounded: true,
    tone: 'primary',
    width: 480,
  },
};

export const Secondary: Story = {
  args: {
    value: 70,
    topLeftLabel: '저장 용량',
    topRightLabel: '16GB 중 3.67GB 채워짐',
    bottomCenterLabel: '학습을 계속해 저장소를 업그레이드해 보세요!',
    height: 8,
    rounded: true,
    tone: 'secondary',
    width: 480,
  },
};


