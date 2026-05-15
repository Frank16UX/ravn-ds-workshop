import type { Meta, StoryObj } from '@storybook/react-vite';
import { Checkbox } from '../../atoms/Checkbox';
import { Label } from '../../atoms/Label';
import { CheckboxGroup } from './CheckboxGroup';

const meta = {
  title: 'Molecules/CheckboxGroup',
  component: CheckboxGroup,
  tags: ['autodocs'],
  argTypes: {
    orientation: { control: 'select', options: ['vertical', 'horizontal'] },
  },
} satisfies Meta<typeof CheckboxGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
  render: () => (
    <CheckboxGroup>
      <Label>Notifications</Label>
      <Checkbox value="email">Email</Checkbox>
      <Checkbox value="sms">SMS</Checkbox>
      <Checkbox value="push">Push</Checkbox>
    </CheckboxGroup>
  ),
};

export const Horizontal: Story = {
  args: {},
  render: () => (
    <CheckboxGroup orientation="horizontal" aria-label="Filters">
      <Checkbox value="new">New</Checkbox>
      <Checkbox value="used">Used</Checkbox>
      <Checkbox value="open">Open box</Checkbox>
    </CheckboxGroup>
  ),
};
