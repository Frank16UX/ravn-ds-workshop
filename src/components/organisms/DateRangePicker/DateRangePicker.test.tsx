import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { DateRangePicker } from './DateRangePicker';

describe('DateRangePicker', () => {
  it('renders without crashing', () => {
    const { container } = render(<DateRangePicker aria-label="Range" />);
    expect(container.firstChild).toBeInTheDocument();
  });
});
