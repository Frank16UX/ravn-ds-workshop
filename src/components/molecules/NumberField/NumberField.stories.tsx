import type { Meta, StoryObj } from '@storybook/react-vite';
import { Label } from '../../atoms/Label';
import { Button } from '../../atoms/Button';
import { Input } from '../Input';
import { NumberField } from './NumberField';

const meta = {
  title: 'Molecules/NumberField',
  component: NumberField,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof NumberField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
  render: () => (
    <div style={{ width: 280 }}>
      <NumberField defaultValue={1} minValue={0}>
        <Label>Quantity</Label>
        <div style={{ display: 'flex', gap: 4 }}>
          <Button slot="decrement" variant="outline" size="sm" isIconOnly>
            −
          </Button>
          <Input style={{ textAlign: 'center' }} />
          <Button slot="increment" variant="outline" size="sm" isIconOnly>
            +
          </Button>
        </div>
      </NumberField>
    </div>
  ),
};
