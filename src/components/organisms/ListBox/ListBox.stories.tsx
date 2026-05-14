import type { Meta, StoryObj } from '@storybook/react-vite';
import { ListBox } from './ListBox';

const meta = {
  title: 'Organisms/ListBox',
  component: ListBox,
  tags: ['autodocs'],
} satisfies Meta<typeof ListBox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div style={{ width: 240 }}>
      <ListBox aria-label="Choices" selectionMode="single">
        <ListBox.Item id="a">Option A</ListBox.Item>
        <ListBox.Item id="b">Option B</ListBox.Item>
        <ListBox.Item id="c">Option C</ListBox.Item>
      </ListBox>
    </div>
  ),
};
