import type { Meta, StoryObj } from '@storybook/react-vite';
import { Label } from '../../atoms/Label';
import { DatePicker } from './DatePicker';

const meta = {
  title: 'Organisms/DatePicker',
  component: DatePicker,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof DatePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div style={{ width: 280 }}>
      <DatePicker>
        <Label>Appointment date</Label>
      </DatePicker>
    </div>
  ),
};
