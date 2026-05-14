import type { Meta, StoryObj } from '@storybook/react-vite';
import { TextField } from '../TextField';
import { Label } from '../../atoms/Label';
import { Textarea } from './Textarea';

const meta = {
  title: 'Molecules/Textarea',
  component: Textarea,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { placeholder: 'Write a message…', minRows: 4 },
  decorators: [(Story) => <div style={{ width: 320 }}>{Story()}</div>],
};

export const Composed: Story = {
  args: {},
  render: () => (
    <div style={{ width: 320 }}>
      <TextField>
        <Label>Message</Label>
        <Textarea placeholder="Type your message…" />
      </TextField>
    </div>
  ),
};
