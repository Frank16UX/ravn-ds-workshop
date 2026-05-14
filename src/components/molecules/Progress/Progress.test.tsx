import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Progress } from './Progress';

describe('Progress', () => {
  it('renders progressbar role', () => {
    render(<Progress aria-label="Loading" value={50} />);
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });
});
