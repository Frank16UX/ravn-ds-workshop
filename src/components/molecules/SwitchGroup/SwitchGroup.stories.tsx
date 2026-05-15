import type { Meta, StoryObj } from '@storybook/react-vite';
import { Switch } from '../../atoms/Switch';
import { SwitchGroup } from './SwitchGroup';

const meta = {
  title: 'Molecules/SwitchGroup',
  component: SwitchGroup,
  tags: ['autodocs'],
  argTypes: {
    orientation: { control: 'select', options: ['vertical', 'horizontal'] },
  },
} satisfies Meta<typeof SwitchGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { label: 'Notifications' },
  render: (args) => (
    <SwitchGroup {...args}>
      <Switch>Email</Switch>
      <Switch>SMS</Switch>
      <Switch>Push</Switch>
    </SwitchGroup>
  ),
};
