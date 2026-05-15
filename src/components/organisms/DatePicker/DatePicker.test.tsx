import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { DatePicker } from './DatePicker';

describe('DatePicker', () => {
  it('renders without crashing', () => {
    const { container } = render(<DatePicker aria-label="Date" />);
    expect(container.firstChild).toBeInTheDocument();
  });
});
