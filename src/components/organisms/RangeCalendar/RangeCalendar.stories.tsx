import type { Meta, StoryObj } from '@storybook/react-vite';
import { RangeCalendar } from './RangeCalendar';

const meta = {
  title: 'Organisms/RangeCalendar',
  component: RangeCalendar,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof RangeCalendar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { 'aria-label': 'Trip dates' } };
