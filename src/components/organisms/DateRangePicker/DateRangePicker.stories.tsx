import type { Meta, StoryObj } from '@storybook/react-vite';
import { Label } from '../../atoms/Label';
import { DateRangePicker } from './DateRangePicker';

const meta = {
  title: 'Organisms/DateRangePicker',
  component: DateRangePicker,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof DateRangePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div style={{ width: 360 }}>
      <DateRangePicker>
        <Label>Trip dates</Label>
      </DateRangePicker>
    </div>
  ),
};
