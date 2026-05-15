import type { Meta, StoryObj } from '@storybook/react-vite';
import { Menu } from '../Menu';
import { Dropdown } from './Dropdown';

const meta = {
  title: 'Organisms/Dropdown',
  component: Dropdown,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Dropdown>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    trigger: <Dropdown.Trigger>Options</Dropdown.Trigger>,
    children: (
      <Menu aria-label="Options">
        <Menu.Item id="profile">Profile</Menu.Item>
        <Menu.Item id="settings">Settings</Menu.Item>
        <Menu.Separator />
        <Menu.Item id="signout">Sign out</Menu.Item>
      </Menu>
    ),
  },
};
