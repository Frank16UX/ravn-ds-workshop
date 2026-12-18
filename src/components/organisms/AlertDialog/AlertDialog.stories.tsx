import type { Meta, StoryObj } from '@storybook/react-vite';
import { DialogTrigger } from 'react-aria-components';
import { Button } from '../../atoms/Button';
import { AlertDialog } from './AlertDialog';

const meta = {
  title: 'Organisms/AlertDialog',
  component: AlertDialog,
  tags: ['autodocs'],
  argTypes: {
    color: { control: 'select', options: ['accent', 'warning', 'danger'] },
  },
} satisfies Meta<typeof AlertDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { title: 'Delete this item?', color: 'danger' },
  render: (args) => (
    <DialogTrigger>
      <Button variant="danger">Delete</Button>
      <AlertDialog
        {...args}
        actions={
          <>
            <Button slot="close" variant="outline">
              Cancel
            </Button>
            <Button slot="close" variant="danger">
              Delete
            </Button>
          </>
        }
      >
        This action cannot be undone.
      </AlertDialog>
    </DialogTrigger>
  ),
};
