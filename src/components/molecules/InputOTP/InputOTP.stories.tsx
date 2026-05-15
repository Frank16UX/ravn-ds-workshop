import type { Meta, StoryObj } from '@storybook/react-vite';
import { InputOTP } from './InputOTP';

const meta = {
  title: 'Molecules/InputOTP',
  component: InputOTP,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  argTypes: {
    length: { control: { type: 'number', min: 4, max: 8 } },
    isDisabled: { control: 'boolean' },
  },
} satisfies Meta<typeof InputOTP>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { length: 6 } };
export const FourDigits: Story = { args: { length: 4 } };
export const Disabled: Story = { args: { length: 6, isDisabled: true, defaultValue: '1234' } };
