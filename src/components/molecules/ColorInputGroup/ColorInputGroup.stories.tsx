import type { Meta, StoryObj } from '@storybook/react-vite';
import { ColorField } from '../ColorField';
import { Input } from '../Input';
import { Label } from '../../atoms/Label';
import { ColorInputGroup } from './ColorInputGroup';

const meta = {
  title: 'Molecules/ColorInputGroup',
  component: ColorInputGroup,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof ColorInputGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { label: 'Brand colors', children: null },
  render: (args) => (
    <ColorInputGroup {...args}>
      <ColorField defaultValue="#0ea5e9">
        <Label>Primary</Label>
        <Input />
      </ColorField>
      <ColorField defaultValue="#22c55e">
        <Label>Accent</Label>
        <Input />
      </ColorField>
    </ColorInputGroup>
  ),
};
