import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Checkbox } from './Checkbox';

describe('Checkbox', () => {
  it('renders with label', () => {
    render(<Checkbox>Agree</Checkbox>);
    expect(screen.getByRole('checkbox', { name: 'Agree' })).toBeInTheDocument();
  });
});
