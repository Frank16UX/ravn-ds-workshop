import type { Meta, StoryObj } from '@storybook/react-vite';
import { Accordion, Disclosure } from './Disclosure';

const meta = {
  title: 'Molecules/Disclosure',
  component: Disclosure,
  tags: ['autodocs'],
} satisfies Meta<typeof Disclosure>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Single: Story = {
  render: () => (
    <div style={{ width: 480 }}>
      <Disclosure>
        <Disclosure.Trigger>What is React Aria?</Disclosure.Trigger>
        <Disclosure.Content>
          React Aria is a library of unstyled, accessible React components.
        </Disclosure.Content>
      </Disclosure>
    </div>
  ),
};

export const AccordionGroup: Story = {
  render: () => (
    <div style={{ width: 480 }}>
      <Accordion>
        <Disclosure id="a">
          <Disclosure.Trigger>Section A</Disclosure.Trigger>
          <Disclosure.Content>Body for A.</Disclosure.Content>
        </Disclosure>
        <Disclosure id="b">
          <Disclosure.Trigger>Section B</Disclosure.Trigger>
          <Disclosure.Content>Body for B.</Disclosure.Content>
        </Disclosure>
        <Disclosure id="c">
          <Disclosure.Trigger>Section C</Disclosure.Trigger>
          <Disclosure.Content>Body for C.</Disclosure.Content>
        </Disclosure>
      </Accordion>
    </div>
  ),
};
