import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../../atoms/Button';
import { Alert } from './Alert';

const meta = {
  title: 'Molecules/Alert',
  component: Alert,
  tags: ['autodocs'],
  argTypes: {
    color: { control: 'select', options: ['info', 'success', 'warning', 'danger'] },
    variant: { control: 'select', options: ['solid', 'soft', 'outline'] },
  },
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { title: 'Heads up', children: 'Something happened that you should know about.' },
  decorators: [(Story) => <div style={{ width: 420 }}>{Story()}</div>],
};

export const WithAction: Story = {
  args: {
    title: 'Update available',
    children: 'A newer version of the app is ready.',
    color: 'success',
    action: <Button size="sm">Update</Button>,
  },
  decorators: [(Story) => <div style={{ width: 420 }}>{Story()}</div>],
};

export const Colors: Story = {
  args: {},
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: 420 }}>
      <Alert color="info" title="Info" />
      <Alert color="success" title="Success" />
      <Alert color="warning" title="Warning" />
      <Alert color="danger" title="Danger" />
    </div>
  ),
};
