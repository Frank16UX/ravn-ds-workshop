import type { Meta, StoryObj } from '@storybook/react-vite';
import { Popover, ListBox, ListBoxItem } from 'react-aria-components';
import { Label } from '../../atoms/Label';
import { Input } from '../../molecules/Input';
import { ComboBox } from './ComboBox';

const meta = {
  title: 'Organisms/ComboBox',
  component: ComboBox,
  tags: ['autodocs'],
} satisfies Meta<typeof ComboBox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div style={{ width: 280 }}>
      <ComboBox>
        <Label>Fruit</Label>
        <Input />
        <Popover>
          <ListBox>
            <ListBoxItem id="apple">Apple</ListBoxItem>
            <ListBoxItem id="banana">Banana</ListBoxItem>
            <ListBoxItem id="grape">Grape</ListBoxItem>
          </ListBox>
        </Popover>
      </ComboBox>
    </div>
  ),
};
