import type { Meta, StoryObj } from '@storybook/react-vite';
import { Checkbox } from './Checkbox';

const meta = {
  title: 'Atoms/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    isDisabled: { control: 'boolean' },
    isIndeterminate: { control: 'boolean' },
  },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { children: 'Accept terms' } };

export const Checked: Story = {
  args: { children: 'Checked', defaultSelected: true },
};

export const Indeterminate: Story = {
  args: { children: 'Indeterminate', isIndeterminate: true },
};

export const Disabled: Story = {
  args: { children: 'Disabled', isDisabled: true },
};
