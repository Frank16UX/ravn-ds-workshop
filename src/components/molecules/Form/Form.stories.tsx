import type { Meta, StoryObj } from '@storybook/react-vite';
import { TextField } from '../TextField';
import { Input } from '../Input';
import { Label } from '../../atoms/Label';
import { Button } from '../../atoms/Button';
import { Form } from './Form';

const meta = {
  title: 'Molecules/Form',
  component: Form,
  tags: ['autodocs'],
} satisfies Meta<typeof Form>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Form style={{ width: 320 }}>
      <TextField isRequired>
        <Label>Email</Label>
        <Input type="email" />
      </TextField>
      <Button type="submit">Submit</Button>
    </Form>
  ),
};
