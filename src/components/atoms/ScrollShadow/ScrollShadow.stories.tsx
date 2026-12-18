import type { Meta, StoryObj } from '@storybook/react-vite';
import { ScrollShadow } from './ScrollShadow';

const meta = {
  title: 'Atoms/ScrollShadow',
  component: ScrollShadow,
  tags: ['autodocs'],
} satisfies Meta<typeof ScrollShadow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <ScrollShadow
      style={{ height: 200, width: 280, padding: 16, border: '1px solid var(--border)' }}
    >
      {Array.from({ length: 20 }).map((_, i) => (
        <p key={i} style={{ margin: '0 0 8px' }}>
          Line {i + 1}
        </p>
      ))}
    </ScrollShadow>
  ),
};
