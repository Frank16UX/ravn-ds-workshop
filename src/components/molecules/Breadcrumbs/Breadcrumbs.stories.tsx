import type { Meta, StoryObj } from '@storybook/react-vite';
import { Link } from 'react-aria-components';
import { Breadcrumbs } from './Breadcrumbs';

const meta = {
  title: 'Molecules/Breadcrumbs',
  component: Breadcrumbs,
  tags: ['autodocs'],
} satisfies Meta<typeof Breadcrumbs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Breadcrumbs>
      <Breadcrumbs.Item>
        <Link href="/">Home</Link>
      </Breadcrumbs.Item>
      <Breadcrumbs.Item>
        <Link href="/library">Library</Link>
      </Breadcrumbs.Item>
      <Breadcrumbs.Item>Data</Breadcrumbs.Item>
    </Breadcrumbs>
  ),
};
