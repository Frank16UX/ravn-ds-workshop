import type { Meta, StoryObj } from '@storybook/react-vite';
import { Label } from '../../atoms/Label';
import { TimeField } from './TimeField';

const meta = {
  title: 'Molecules/TimeField',
  component: TimeField,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof TimeField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div style={{ width: 220 }}>
      <TimeField>
        <Label>Arrival time</Label>
      </TimeField>
    </div>
  ),
};
