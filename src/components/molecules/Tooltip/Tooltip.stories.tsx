import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../../atoms/Button';
import { Tooltip, TooltipTrigger } from './Tooltip';

const meta = {
  title: 'Molecules/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <TooltipTrigger delay={200}>
      <Button>Hover or focus me</Button>
      <Tooltip>Useful information</Tooltip>
    </TooltipTrigger>
  ),
};
