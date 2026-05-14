import type { Meta, StoryObj } from '@storybook/react-vite';
import { DialogTrigger, Dialog } from 'react-aria-components';
import { Button } from '../../atoms/Button';
import { Popover } from './Popover';

const meta = {
  title: 'Organisms/Popover',
  component: Popover,
  tags: ['autodocs'],
} satisfies Meta<typeof Popover>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <DialogTrigger>
      <Button>Open popover</Button>
      <Popover>
        <Dialog>
          <Popover.Content>
            <p style={{ margin: 0 }}>Hello from a popover!</p>
          </Popover.Content>
        </Dialog>
      </Popover>
    </DialogTrigger>
  ),
};
