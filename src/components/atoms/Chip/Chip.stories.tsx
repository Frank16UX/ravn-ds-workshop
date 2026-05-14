import type { Meta, StoryObj } from '@storybook/react-vite';
import { Chip } from './Chip';

const meta = {
  title: 'Atoms/Chip',
  component: Chip,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  argTypes: {
    color: {
      control: 'select',
      options: ['default', 'accent', 'success', 'warning', 'danger'],
    },
    variant: { control: 'select', options: ['solid', 'soft', 'outline'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
  },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { children: 'Label', color: 'accent' } };

export const Variants: Story = {
  args: { children: '' },
  render: () => (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      <Chip variant="solid" color="accent">Solid</Chip>
      <Chip variant="soft" color="accent">Soft</Chip>
      <Chip variant="outline" color="accent">Outline</Chip>
    </div>
  ),
};
