import type { Meta, StoryObj } from '@storybook/react-vite';
import { parseColor } from 'react-aria-components';
import { ColorArea } from '../../molecules/ColorArea';
import { ColorSlider } from '../../molecules/ColorSlider';
import { ColorPicker } from './ColorPicker';

const meta = {
  title: 'Organisms/ColorPicker',
  component: ColorPicker,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof ColorPicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { defaultValue: parseColor('hsb(220, 80%, 90%)') },
  render: (args) => (
    <ColorPicker {...args}>
      <ColorArea xChannel="saturation" yChannel="brightness" />
      <ColorSlider channel="hue" />
    </ColorPicker>
  ),
};
