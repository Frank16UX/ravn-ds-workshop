import type { Meta, StoryObj } from '@storybook/react-vite';
import { ProgressCircle } from './ProgressCircle';

const meta = {
  title: 'Atoms/ProgressCircle',
  component: ProgressCircle,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  argTypes: {
    color: { control: 'select', options: ['accent', 'success', 'warning', 'danger'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    value: { control: { type: 'range', min: 0, max: 100 } },
  },
} satisfies Meta<typeof ProgressCircle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { value: 65, showValue: true, 'aria-label': 'Loading' } };
export const Indeterminate: Story = { args: { isIndeterminate: true, 'aria-label': 'Loading' } };
