import type { Meta, StoryObj } from '@storybook/react-vite';
import { parseColor } from 'react-aria-components';
import { ColorSlider } from './ColorSlider';

const meta = {
  title: 'Molecules/ColorSlider',
  component: ColorSlider,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof ColorSlider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { defaultValue: parseColor('hsl(180, 80%, 50%)'), channel: 'hue' },
};
