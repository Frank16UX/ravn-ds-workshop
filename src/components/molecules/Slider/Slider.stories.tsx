import type { Meta, StoryObj } from '@storybook/react-vite';
import { Slider } from './Slider';

const meta = {
  title: 'Molecules/Slider',
  component: Slider,
  tags: ['autodocs'],
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { label: 'Volume', defaultValue: 30 },
  decorators: [(Story) => <div style={{ width: 320 }}>{Story()}</div>],
};

export const Range: Story = {
  args: { label: 'Range', defaultValue: [20, 80] },
  decorators: [(Story) => <div style={{ width: 320 }}>{Story()}</div>],
};
