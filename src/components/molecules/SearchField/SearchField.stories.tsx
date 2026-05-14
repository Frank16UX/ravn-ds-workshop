import type { Meta, StoryObj } from '@storybook/react-vite';
import { Label } from '../../atoms/Label';
import { Input } from '../Input';
import { SearchField } from './SearchField';

const meta = {
  title: 'Molecules/SearchField',
  component: SearchField,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof SearchField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
  render: () => (
    <div style={{ width: 320 }}>
      <SearchField>
        <Label>Search</Label>
        <Input placeholder="Search products…" />
      </SearchField>
    </div>
  ),
};
