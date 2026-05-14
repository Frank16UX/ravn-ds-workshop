import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Switch } from './Switch';

describe('Switch', () => {
  it('renders with label', () => {
    render(<Switch>Toggle</Switch>);
    expect(screen.getByRole('switch', { name: 'Toggle' })).toBeInTheDocument();
  });
});
