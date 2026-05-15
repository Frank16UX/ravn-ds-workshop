import type { Meta, StoryObj } from '@storybook/react-vite';
import { ToggleButton } from '../../atoms/ToggleButton';
import { ToggleButtonGroup } from './ToggleButtonGroup';

const meta = {
  title: 'Molecules/ToggleButtonGroup',
  component: ToggleButtonGroup,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  argTypes: {
    orientation: { control: 'select', options: ['horizontal', 'vertical'] },
    attached: { control: 'boolean' },
  },
} satisfies Meta<typeof ToggleButtonGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { selectionMode: 'single', defaultSelectedKeys: ['left'] },
  render: (args) => (
    <ToggleButtonGroup {...args}>
      <ToggleButton id="left">Left</ToggleButton>
      <ToggleButton id="center">Center</ToggleButton>
      <ToggleButton id="right">Right</ToggleButton>
    </ToggleButtonGroup>
  ),
};

export const Attached: Story = {
  args: { selectionMode: 'multiple', attached: true },
  render: (args) => (
    <ToggleButtonGroup {...args}>
      <ToggleButton id="bold">B</ToggleButton>
      <ToggleButton id="italic">I</ToggleButton>
      <ToggleButton id="underline">U</ToggleButton>
    </ToggleButtonGroup>
  ),
};
