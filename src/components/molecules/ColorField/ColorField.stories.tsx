import type { Meta, StoryObj } from '@storybook/react-vite';
import { Label } from '../../atoms/Label';
import { Input } from '../Input';
import { ColorField } from './ColorField';

const meta = {
  title: 'Molecules/ColorField',
  component: ColorField,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof ColorField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div style={{ width: 240 }}>
      <ColorField defaultValue="#0ea5e9">
        <Label>Brand color</Label>
        <Input />
      </ColorField>
    </div>
  ),
};
