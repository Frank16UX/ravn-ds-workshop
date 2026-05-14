import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Chip } from './Chip';

describe('Chip', () => {
  it('renders the label', () => {
    render(<Chip>Hello</Chip>);
    expect(screen.getByText('Hello')).toBeInTheDocument();
  });

  it('applies variant and type via data attributes', () => {
    render(
      <Chip variant="soft" type="success" data-testid="chip">
        Tag
      </Chip>,
    );
    const el = screen.getByTestId('chip');
    expect(el).toHaveAttribute('data-variant', 'soft');
    expect(el).toHaveAttribute('data-type', 'success');
  });

  it('renders prefix and suffix slots', () => {
    render(
      <Chip prefix={<span data-testid="pre" />} suffix={<span data-testid="suf" />}>
        Tag
      </Chip>,
    );
    expect(screen.getByTestId('pre')).toBeInTheDocument();
    expect(screen.getByTestId('suf')).toBeInTheDocument();
  });
});
