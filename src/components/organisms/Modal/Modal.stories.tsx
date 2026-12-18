import type { Meta, StoryObj } from '@storybook/react-vite';
import { Heading, DialogTrigger } from 'react-aria-components';
import { Button } from '../../atoms/Button';
import { Modal } from './Modal';

const meta = {
  title: 'Organisms/Modal',
  component: Modal,
  tags: ['autodocs'],
} satisfies Meta<typeof Modal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { isOpen: false },
  render: () => (
    <DialogTrigger>
      <Button>Open modal</Button>
      <Modal>
        <Modal.Header>
          <Heading slot="title" style={{ margin: 0 }}>
            Modal title
          </Heading>
        </Modal.Header>
        <Modal.Body>This is a modal body. Close with the Escape key.</Modal.Body>
        <Modal.Footer>
          <Button slot="close" variant="outline">
            Cancel
          </Button>
          <Button slot="close">Confirm</Button>
        </Modal.Footer>
      </Modal>
    </DialogTrigger>
  ),
};
