import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { DateField } from './DateField';

describe('DateField', () => {
  it('renders without crashing', () => {
    const { container } = render(<DateField aria-label="Date" />);
    expect(container.firstChild).toBeInTheDocument();
  });
});
