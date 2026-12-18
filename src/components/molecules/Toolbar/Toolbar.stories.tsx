import type { Meta, StoryObj } from '@storybook/react-vite';
import { ToggleButton } from '../../atoms/ToggleButton';
import { Toolbar } from './Toolbar';

const meta = {
  title: 'Molecules/Toolbar',
  component: Toolbar,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Toolbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Toolbar aria-label="Text formatting">
      <ToggleButton size="sm" variant="ghost">
        B
      </ToggleButton>
      <ToggleButton size="sm" variant="ghost">
        I
      </ToggleButton>
      <ToggleButton size="sm" variant="ghost">
        U
      </ToggleButton>
    </Toolbar>
  ),
};
