import type { Meta, StoryObj } from '@storybook/react-vite';
import { parseColor } from 'react-aria-components';
import { ColorArea } from './ColorArea';

const meta = {
  title: 'Molecules/ColorArea',
  component: ColorArea,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof ColorArea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { defaultValue: parseColor('hsb(220, 100%, 100%)') },
};
