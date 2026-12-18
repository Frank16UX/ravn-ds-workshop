import type { Meta, StoryObj } from '@storybook/react-vite';
import { Text } from './Text';

const meta = {
  title: 'Atoms/Text',
  component: Text,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: [
        'heading-1',
        'heading-2',
        'heading-3',
        'heading-4',
        'body-base',
        'body-base-medium',
        'body-sm',
        'body-sm-medium',
        'body-xs',
        'body-xs-medium',
      ],
    },
    color: {
      control: 'select',
      options: ['inherit', 'default', 'muted', 'accent', 'success', 'warning', 'danger'],
    },
  },
} satisfies Meta<typeof Text>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { children: 'The quick brown fox jumps over the lazy dog.' },
};

export const Variants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <Text variant="heading-1" as="h1">
        Heading 1
      </Text>
      <Text variant="heading-2" as="h2">
        Heading 2
      </Text>
      <Text variant="heading-3" as="h3">
        Heading 3
      </Text>
      <Text variant="heading-4" as="h4">
        Heading 4
      </Text>
      <Text variant="body-base">Body base</Text>
      <Text variant="body-sm">Body small</Text>
      <Text variant="body-xs">Body extra small</Text>
    </div>
  ),
};
