import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../../atoms/Button';
import { ToastProvider, toastQueue } from './Toast';

const meta = {
  title: 'Organisms/Toast',
  component: ToastProvider,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof ToastProvider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div>
      <div style={{ display: 'flex', gap: 8 }}>
        <Button onPress={() => toastQueue.add({ title: 'Saved', variant: 'success' })}>
          Success
        </Button>
        <Button
          variant="outline"
          onPress={() =>
            toastQueue.add({
              title: 'Heads up',
              description: 'Your storage is 90% full.',
              variant: 'warning',
            })
          }
        >
          Warning
        </Button>
        <Button
          variant="danger"
          onPress={() =>
            toastQueue.add({ title: 'Failed to save', variant: 'danger' }, { timeout: 5000 })
          }
        >
          Danger
        </Button>
      </div>
      <ToastProvider />
    </div>
  ),
};
