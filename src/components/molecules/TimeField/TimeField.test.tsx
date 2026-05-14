import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { TimeField } from './TimeField';

describe('TimeField', () => {
  it('renders without crashing', () => {
    const { container } = render(<TimeField aria-label="Time" />);
    expect(container.firstChild).toBeInTheDocument();
  });
});
