import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card } from './Card';
import { Button } from '../../atoms/Button';

const meta = {
  title: 'Molecules/Card',
  component: Card,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['elevated', 'outlined', 'flat'] },
    interactive: { control: 'boolean' },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { variant: 'elevated' },
  render: (args) => (
    <Card {...args} style={{ width: 320 }}>
      <Card.Header>
        <Card.Title>Card title</Card.Title>
        <Card.Description>Quick summary of what this card represents.</Card.Description>
      </Card.Header>
      <Card.Content>
        <p style={{ margin: 0 }}>This is the body of the card.</p>
      </Card.Content>
      <Card.Footer>
        <Button variant="outline" size="sm">
          Cancel
        </Button>
        <Button size="sm">Confirm</Button>
      </Card.Footer>
    </Card>
  ),
};

export const Outlined: Story = {
  args: { variant: 'outlined' },
  render: (args) => (
    <Card {...args} style={{ width: 320 }}>
      <Card.Content>
        <p style={{ margin: 0 }}>Outlined card body.</p>
      </Card.Content>
    </Card>
  ),
};
