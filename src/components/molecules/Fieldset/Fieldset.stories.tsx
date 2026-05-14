import type { Meta, StoryObj } from '@storybook/react-vite';
import { Checkbox } from '../../atoms/Checkbox';
import { Fieldset } from './Fieldset';

const meta = {
  title: 'Molecules/Fieldset',
  component: Fieldset,
  tags: ['autodocs'],
} satisfies Meta<typeof Fieldset>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { legend: 'Preferences', description: 'Pick the options that apply.' },
  render: (args) => (
    <Fieldset {...args}>
      <Checkbox>Email me weekly updates</Checkbox>
      <Checkbox>Send marketing offers</Checkbox>
      <Checkbox>Share data with partners</Checkbox>
    </Fieldset>
  ),
};
