import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { CloseButton } from './CloseButton';

describe('CloseButton', () => {
  it('has accessible name', () => {
    render(<CloseButton />);
    expect(screen.getByRole('button', { name: 'Close' })).toBeInTheDocument();
  });
});
