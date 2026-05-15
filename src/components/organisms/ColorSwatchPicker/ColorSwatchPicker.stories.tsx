import type { Meta, StoryObj } from '@storybook/react-vite';
import { ColorSwatchPicker } from './ColorSwatchPicker';

const meta = {
  title: 'Organisms/ColorSwatchPicker',
  component: ColorSwatchPicker,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof ColorSwatchPicker>;

export default meta;
type Story = StoryObj<typeof meta>;

const palette = ['#0ea5e9', '#22c55e', '#ffb22c', '#ef4444', '#8b5cf6', '#ec4899'];

export const Default: Story = {
  args: { defaultValue: palette[0], 'aria-label': 'Color' },
  render: (args) => (
    <ColorSwatchPicker {...args}>
      {palette.map((c) => (
        <ColorSwatchPicker.Item key={c} color={c} />
      ))}
    </ColorSwatchPicker>
  ),
};
