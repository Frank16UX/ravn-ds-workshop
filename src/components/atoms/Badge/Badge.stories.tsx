import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from './Badge';

const Avatar = () => (
  <div
    style={{
      width: 40,
      height: 40,
      borderRadius: 'var(--radius-full)',
      background: 'var(--surface-tertiary)',
    }}
  />
);

const meta = {
  title: 'Atoms/Badge',
  component: Badge,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  argTypes: {
    color: {
      control: 'select',
      options: ['default', 'accent', 'success', 'warning', 'danger'],
    },
    variant: { control: 'select', options: ['solid', 'dot'] },
    placement: {
      control: 'select',
      options: ['top-right', 'top-left', 'bottom-right', 'bottom-left'],
    },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { content: '5', children: <Avatar /> },
};

export const Dot: Story = {
  args: { variant: 'dot', children: <Avatar /> },
};

export const Colors: Story = {
  args: { content: '5', children: <Avatar /> },
  render: () => (
    <div style={{ display: 'flex', gap: 24 }}>
      <Badge content="5" color="accent">
        <Avatar />
      </Badge>
      <Badge content="5" color="success">
        <Avatar />
      </Badge>
      <Badge content="5" color="warning">
        <Avatar />
      </Badge>
      <Badge content="5" color="danger">
        <Avatar />
      </Badge>
    </div>
  ),
};
