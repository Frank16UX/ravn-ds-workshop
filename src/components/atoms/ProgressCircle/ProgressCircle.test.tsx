import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { ProgressCircle } from './ProgressCircle';

describe('ProgressCircle', () => {
  it('renders with progressbar role', () => {
    render(<ProgressCircle aria-label="Loading" value={40} />);
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });
});
