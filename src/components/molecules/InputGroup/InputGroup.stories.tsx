import type { Meta, StoryObj } from '@storybook/react-vite';
import { TextField } from '../TextField';
import { Input } from '../Input';
import { InputGroup } from './InputGroup';

const meta = {
  title: 'Molecules/InputGroup',
  component: InputGroup,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  argTypes: { size: { control: 'select', options: ['sm', 'md', 'lg'] } },
} satisfies Meta<typeof InputGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithPrefix: Story = {
  args: { startContent: '$' },
  render: (args) => (
    <div style={{ width: 280 }}>
      <TextField>
        <InputGroup {...args}>
          <Input placeholder="0.00" />
        </InputGroup>
      </TextField>
    </div>
  ),
};

export const WithSuffix: Story = {
  args: { endContent: '@example.com' },
  render: (args) => (
    <div style={{ width: 320 }}>
      <TextField>
        <InputGroup {...args}>
          <Input placeholder="username" />
        </InputGroup>
      </TextField>
    </div>
  ),
};
