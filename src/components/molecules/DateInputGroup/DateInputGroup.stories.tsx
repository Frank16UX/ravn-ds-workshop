import type { Meta, StoryObj } from '@storybook/react-vite';
import { DateField } from '../DateField';
import { DateInputGroup } from './DateInputGroup';

const meta = {
  title: 'Molecules/DateInputGroup',
  component: DateInputGroup,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof DateInputGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: 'Travel window',
    description: 'Enter departure and return.',
    children: null,
  },
  render: (args) => (
    <DateInputGroup {...args}>
      <DateField aria-label="Depart" />
      <DateField aria-label="Return" />
    </DateInputGroup>
  ),
};
