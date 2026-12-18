import type { Meta, StoryObj } from '@storybook/react-vite';
import { Popover, ListBox, ListBoxItem } from 'react-aria-components';
import { Label } from '../../atoms/Label';
import { Input } from '../../molecules/Input';
import { Autocomplete } from './Autocomplete';

const meta = {
  title: 'Organisms/Autocomplete',
  component: Autocomplete,
  tags: ['autodocs'],
} satisfies Meta<typeof Autocomplete>;

export default meta;
type Story = StoryObj<typeof meta>;

const fruits = ['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry', 'Fig', 'Grape'];

export const Default: Story = {
  render: () => (
    <div style={{ width: 280 }}>
      <Autocomplete>
        <Label>Pick a fruit</Label>
        <Input placeholder="Type to filter…" />
        <Popover>
          <ListBox>
            {fruits.map((f) => (
              <ListBoxItem key={f} id={f}>
                {f}
              </ListBoxItem>
            ))}
          </ListBox>
        </Popover>
      </Autocomplete>
    </div>
  ),
};
