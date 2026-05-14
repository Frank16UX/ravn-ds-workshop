import type { Meta, StoryObj } from '@storybook/react-vite';
import { parseColor } from 'react-aria-components';
import { ColorSwatch } from './ColorSwatch';

const meta = {
  title: 'Atoms/ColorSwatch',
  component: ColorSwatch,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  argTypes: { size: { control: 'select', options: ['sm', 'md', 'lg'] } },
} satisfies Meta<typeof ColorSwatch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { color: parseColor('#0ea5e9') },
};

export const Palette: Story = {
  args: {},
  render: () => (
    <div style={{ display: 'flex', gap: 8 }}>
      <ColorSwatch color={parseColor('#0ea5e9')} />
      <ColorSwatch color={parseColor('#22c55e')} />
      <ColorSwatch color={parseColor('#ffb22c')} />
      <ColorSwatch color={parseColor('#ef4444')} />
    </div>
  ),
};
