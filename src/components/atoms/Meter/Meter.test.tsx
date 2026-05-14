import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Meter } from './Meter';

describe('Meter', () => {
  it('renders meter role', () => {
    render(<Meter aria-label="Storage" value={50} />);
    expect(screen.getByRole('meter')).toBeInTheDocument();
  });
});
