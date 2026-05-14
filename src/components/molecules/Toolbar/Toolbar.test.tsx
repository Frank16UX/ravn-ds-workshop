import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Toolbar } from './Toolbar';

describe('Toolbar', () => {
  it('renders toolbar role', () => {
    render(<Toolbar aria-label="Tools">children</Toolbar>);
    expect(screen.getByRole('toolbar')).toBeInTheDocument();
  });
});
