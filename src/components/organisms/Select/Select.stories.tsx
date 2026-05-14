import type { Meta, StoryObj } from '@storybook/react-vite';
import { Label } from '../../atoms/Label';
import { Select } from './Select';

const meta = {
  title: 'Organisms/Select',
  component: Select,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div style={{ width: 280 }}>
      <Select>
        <Label>Country</Label>
        <Select.Trigger />
        <Select.Popover>
          <Select.ListBox>
            <Select.Item id="us">United States</Select.Item>
            <Select.Item id="ca">Canada</Select.Item>
            <Select.Item id="mx">Mexico</Select.Item>
          </Select.ListBox>
        </Select.Popover>
      </Select>
    </div>
  ),
};
