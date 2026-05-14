import type { Meta, StoryObj } from '@storybook/react-vite';
import { Meter } from './Meter';

const meta = {
  title: 'Atoms/Meter',
  component: Meter,
  tags: ['autodocs'],
} satisfies Meta<typeof Meter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { label: 'Storage', value: 72 },
  decorators: [(Story) => <div style={{ width: 320 }}>{Story()}</div>],
};
