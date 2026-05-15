import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { DateInputGroup } from './DateInputGroup';

describe('DateInputGroup', () => {
  it('renders label', () => {
    render(
      <DateInputGroup label="Range">
        <input aria-label="x" />
      </DateInputGroup>,
    );
    expect(screen.getByText('Range')).toBeInTheDocument();
  });
});
