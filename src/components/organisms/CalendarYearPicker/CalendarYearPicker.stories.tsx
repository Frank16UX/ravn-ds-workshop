import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { CalendarYearPicker } from './CalendarYearPicker';

const meta = {
  title: 'Organisms/CalendarYearPicker',
  component: CalendarYearPicker,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof CalendarYearPicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => {
    const [year, setYear] = useState(2026);
    return <CalendarYearPicker value={year} onChange={setYear} />;
  },
};
