import type { Meta, StoryObj } from '@storybook/react-vite';
import { Description } from './Description';

const meta = {
  title: 'Atoms/Description',
  component: Description,
  tags: ['autodocs'],
} satisfies Meta<typeof Description>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { children: 'Short helper text describing the field above.' },
};
