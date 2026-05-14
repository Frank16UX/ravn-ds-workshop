import type { Meta, StoryObj } from '@storybook/react-vite';
import { FieldError, Text } from 'react-aria-components';
import { Label } from '../../atoms/Label';
import { Input } from '../Input';
import { TextField } from './TextField';

const meta = {
  title: 'Molecules/TextField',
  component: TextField,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
  render: () => (
    <div style={{ width: 320 }}>
      <TextField>
        <Label>Email</Label>
        <Input placeholder="you@example.com" />
        <Text slot="description" style={{ fontSize: 12, color: 'var(--foreground-muted)' }}>
          We&apos;ll never share your email.
        </Text>
      </TextField>
    </div>
  ),
};

export const Invalid: Story = {
  args: {},
  render: () => (
    <div style={{ width: 320 }}>
      <TextField isInvalid>
        <Label>Email</Label>
        <Input defaultValue="bad-input" />
        <FieldError style={{ color: 'var(--danger-default)', fontSize: 12 }}>
          Please enter a valid email.
        </FieldError>
      </TextField>
    </div>
  ),
};
