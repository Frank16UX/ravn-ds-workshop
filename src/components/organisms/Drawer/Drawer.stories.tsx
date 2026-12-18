import type { Meta, StoryObj } from '@storybook/react-vite';
import { DialogTrigger, Heading } from 'react-aria-components';
import { Button } from '../../atoms/Button';
import { Drawer } from './Drawer';

const meta = {
  title: 'Organisms/Drawer',
  component: Drawer,
  tags: ['autodocs'],
  argTypes: {
    placement: { control: 'select', options: ['left', 'right', 'top', 'bottom'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
  },
} satisfies Meta<typeof Drawer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { placement: 'right' },
  render: (args) => (
    <DialogTrigger>
      <Button>Open drawer</Button>
      <Drawer {...args}>
        <Heading slot="title" style={{ margin: 0 }}>
          Drawer title
        </Heading>
        <p>Drawer content goes here.</p>
        <Button slot="close" variant="outline">
          Close
        </Button>
      </Drawer>
    </DialogTrigger>
  ),
};
