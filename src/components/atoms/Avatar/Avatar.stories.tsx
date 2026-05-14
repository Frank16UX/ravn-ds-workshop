import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar } from './Avatar';

const meta = {
  title: 'Atoms/Avatar',
  component: Avatar,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg', 'xl'] },
    shape: { control: 'select', options: ['circle', 'square'] },
  },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const FromName: Story = { args: { name: 'Frank Perez' } };

export const FromImage: Story = {
  args: {
    src: 'https://i.pravatar.cc/96?img=12',
    name: 'Frank Perez',
  },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <Avatar name="Frank Perez" size="sm" />
      <Avatar name="Frank Perez" size="md" />
      <Avatar name="Frank Perez" size="lg" />
      <Avatar name="Frank Perez" size="xl" />
    </div>
  ),
};
