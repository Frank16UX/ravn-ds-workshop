import type { Meta, StoryObj } from '@storybook/react-vite';
import { TextField } from '../TextField';
import { Input } from '../Input';
import { Label } from '../../atoms/Label';
import { FieldError } from './FieldError';

const meta = {
  title: 'Molecules/FieldError',
  component: FieldError,
  tags: ['autodocs'],
} satisfies Meta<typeof FieldError>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div style={{ width: 320 }}>
      <TextField isInvalid>
        <Label>Email</Label>
        <Input defaultValue="bad-input" />
        <FieldError>Please enter a valid email.</FieldError>
      </TextField>
    </div>
  ),
};
