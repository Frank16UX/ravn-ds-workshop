import type { Meta, StoryObj } from '@storybook/react-vite';
import { Radio, RadioGroup } from './Radio';

const meta = {
  title: 'Atoms/Radio',
  component: RadioGroup,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
  render: () => (
    <RadioGroup aria-label="Favorite fruit">
      <Radio value="apple">Apple</Radio>
      <Radio value="banana">Banana</Radio>
      <Radio value="grape">Grape</Radio>
    </RadioGroup>
  ),
};

export const Horizontal: Story = {
  args: {},
  render: () => (
    <RadioGroup aria-label="Alignment" orientation="horizontal">
      <Radio value="left">Left</Radio>
      <Radio value="center">Center</Radio>
      <Radio value="right">Right</Radio>
    </RadioGroup>
  ),
};
