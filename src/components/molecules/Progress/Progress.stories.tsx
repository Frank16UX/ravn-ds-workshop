import type { Meta, StoryObj } from '@storybook/react-vite';
import { Progress } from './Progress';

const meta = {
  title: 'Molecules/Progress',
  component: Progress,
  tags: ['autodocs'],
  argTypes: {
    color: { control: 'select', options: ['accent', 'success', 'warning', 'danger'] },
    value: { control: { type: 'range', min: 0, max: 100 } },
  },
} satisfies Meta<typeof Progress>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { label: 'Uploading', value: 65 },
  decorators: [(Story) => <div style={{ width: 320 }}>{Story()}</div>],
};

export const Indeterminate: Story = {
  args: { label: 'Loading', isIndeterminate: true, showValue: false },
  decorators: [(Story) => <div style={{ width: 320 }}>{Story()}</div>],
};
