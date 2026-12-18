import type { Meta, StoryObj } from '@storybook/react-vite';
import { Chip, type ChipType, type ChipVariant, type ChipSize } from './Chip';

const meta: Meta<typeof Chip> = {
  title: 'Atoms/Chip',
  component: Chip,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'tertiary', 'soft'],
    },
    type: {
      control: 'select',
      options: ['default', 'accent', 'success', 'warning', 'danger'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Chip>;

const Dot = () => (
  <svg viewBox="0 0 8 8" aria-hidden="true">
    <circle cx="4" cy="4" r="3" fill="currentColor" />
  </svg>
);

const Close = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M4 4l8 8M12 4l-8 8" strokeLinecap="round" />
  </svg>
);

export const Default: Story = {
  args: {
    children: 'Label',
    variant: 'primary',
    type: 'accent',
    size: 'lg',
  },
};

export const WithAffixes: Story = {
  args: {
    children: 'Label',
    variant: 'soft',
    type: 'success',
    size: 'lg',
    prefix: <Dot />,
    suffix: <Close />,
  },
};

const variants: ChipVariant[] = ['primary', 'secondary', 'tertiary', 'soft'];
const types: ChipType[] = ['default', 'accent', 'success', 'warning', 'danger'];
const sizes: ChipSize[] = ['sm', 'md', 'lg'];

export const Matrix: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 24 }}>
      {variants.map((variant) => (
        <div key={variant} style={{ display: 'grid', gap: 12 }}>
          <strong style={{ textTransform: 'capitalize' }}>{variant}</strong>
          {sizes.map((size) => (
            <div
              key={size}
              style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}
            >
              <code style={{ width: 24, fontSize: 11, opacity: 0.6 }}>{size}</code>
              {types.map((type) => (
                <Chip key={type} variant={variant} type={type} size={size}>
                  Label
                </Chip>
              ))}
            </div>
          ))}
        </div>
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      {sizes.map((size) => (
        <Chip key={size} size={size} variant="soft" type="accent">
          {size.toUpperCase()}
        </Chip>
      ))}
    </div>
  ),
};
