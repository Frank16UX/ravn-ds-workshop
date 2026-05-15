import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { CalendarYearPicker } from './CalendarYearPicker';

describe('CalendarYearPicker', () => {
  it('renders a grid of years', () => {
    render(<CalendarYearPicker defaultValue={2026} />);
    expect(screen.getByRole('grid')).toBeInTheDocument();
    expect(screen.getByRole('gridcell', { name: '2026' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
  });
});
