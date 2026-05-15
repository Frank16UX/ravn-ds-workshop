import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { InputGroup } from './InputGroup';

describe('InputGroup', () => {
  it('renders adornments', () => {
    render(
      <InputGroup startContent="$" endContent="USD">
        <input aria-label="amount" />
      </InputGroup>,
    );
    expect(screen.getByText('$')).toBeInTheDocument();
    expect(screen.getByText('USD')).toBeInTheDocument();
  });
});
