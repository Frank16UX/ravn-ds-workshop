import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../../atoms/Button';
import { Menu, MenuTrigger } from './Menu';

const meta = {
  title: 'Organisms/Menu',
  component: Menu,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Menu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <MenuTrigger>
      <Button variant="outline">Open menu</Button>
      <Menu.Popover>
        <Menu aria-label="Actions">
          <Menu.Item id="copy">Copy</Menu.Item>
          <Menu.Item id="paste">Paste</Menu.Item>
          <Menu.Separator />
          <Menu.Item id="delete">Delete</Menu.Item>
        </Menu>
      </Menu.Popover>
    </MenuTrigger>
  ),
};
