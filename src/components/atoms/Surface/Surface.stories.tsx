import type { Meta, StoryObj } from '@storybook/react-vite';
import { Surface } from './Surface';

const meta = {
  title: 'Atoms/Surface',
  component: Surface,
  tags: ['autodocs'],
  argTypes: {
    level: { control: 'select', options: ['default', 'secondary', 'tertiary'] },
    padding: { control: 'select', options: ['none', 'sm', 'md', 'lg'] },
    radius: { control: 'select', options: ['none', 'sm', 'md', 'lg', 'xl', '2xl'] },
    bordered: { control: 'boolean' },
  },
} satisfies Meta<typeof Surface>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { children: 'Surface content', bordered: true },
  decorators: [(Story) => <div style={{ width: 280 }}>{Story()}</div>],
};

export const Levels: Story = {
  args: {},
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: 280 }}>
      <Surface level="default" bordered>
        Default
      </Surface>
      <Surface level="secondary">Secondary</Surface>
      <Surface level="tertiary">Tertiary</Surface>
    </div>
  ),
};
