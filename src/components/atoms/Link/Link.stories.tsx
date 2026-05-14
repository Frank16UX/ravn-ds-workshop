import type { Meta, StoryObj } from '@storybook/react-vite';
import { Link } from './Link';

const meta = {
  title: 'Atoms/Link',
  component: Link,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  argTypes: {
    size: { control: 'select', options: ['sm', 'base'] },
    underline: { control: 'select', options: ['always', 'hover', 'none'] },
    isExternal: { control: 'boolean' },
  },
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { children: 'Read more', href: '#' },
};

export const External: Story = {
  args: { children: 'Open in new tab', href: 'https://example.com', isExternal: true },
};
