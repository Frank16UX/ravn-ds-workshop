import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { ToggleButton } from './ToggleButton';

describe('ToggleButton', () => {
  it('renders with label', () => {
    render(<ToggleButton>Bold</ToggleButton>);
    expect(screen.getByRole('button', { name: 'Bold' })).toBeInTheDocument();
  });
});
