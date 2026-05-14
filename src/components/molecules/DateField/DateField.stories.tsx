import type { Meta, StoryObj } from '@storybook/react-vite';
import { Label } from '../../atoms/Label';
import { DateField } from './DateField';

const meta = {
  title: 'Molecules/DateField',
  component: DateField,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof DateField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div style={{ width: 280 }}>
      <DateField>
        <Label>Birthday</Label>
      </DateField>
    </div>
  ),
};
