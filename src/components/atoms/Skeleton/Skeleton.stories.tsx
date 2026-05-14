import type { Meta, StoryObj } from '@storybook/react-vite';
import { Skeleton } from './Skeleton';

const meta = {
  title: 'Atoms/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  argTypes: {
    isLoaded: { control: 'boolean' },
  },
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => <Skeleton style={{ width: 240, height: 16 }} />,
};

export const Block: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: 280 }}>
      <Skeleton style={{ width: '60%', height: 12 }} />
      <Skeleton style={{ width: '100%', height: 12 }} />
      <Skeleton style={{ width: '80%', height: 12 }} />
    </div>
  ),
};

export const Loaded: Story = {
  args: { isLoaded: true, children: 'Content has loaded' },
};
