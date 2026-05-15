import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { RangeCalendar } from './RangeCalendar';

describe('RangeCalendar', () => {
  it('renders application role', () => {
    render(<RangeCalendar aria-label="Range" />);
    expect(screen.getByRole('application')).toBeInTheDocument();
  });
});
