import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tabs } from './Tabs';

const meta = {
  title: 'Molecules/Tabs',
  component: Tabs,
  tags: ['autodocs'],
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Tabs defaultSelectedKey="overview">
      <Tabs.List aria-label="Tabs">
        <Tabs.Tab id="overview">Overview</Tabs.Tab>
        <Tabs.Tab id="usage">Usage</Tabs.Tab>
        <Tabs.Tab id="api">API</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel id="overview">Overview content</Tabs.Panel>
      <Tabs.Panel id="usage">Usage content</Tabs.Panel>
      <Tabs.Panel id="api">API content</Tabs.Panel>
    </Tabs>
  ),
  decorators: [(Story) => <div style={{ width: 480 }}>{Story()}</div>],
};
