import type { Meta, StoryObj } from '@storybook/react-vite';
import { Header } from './Header';

const meta = {
  title: 'Atoms/Header',
  component: Header,
  tags: ['autodocs'],
  argTypes: { level: { control: 'select', options: [1, 2, 3, 4] } },
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { children: 'Heading text', level: 2 } };

export const Levels: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <Header level={1}>Level 1 heading</Header>
      <Header level={2}>Level 2 heading</Header>
      <Header level={3}>Level 3 heading</Header>
      <Header level={4}>Level 4 heading</Header>
    </div>
  ),
};
