import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { ScrollShadow } from './ScrollShadow';

describe('ScrollShadow', () => {
  it('renders without crashing', () => {
    const { container } = render(<ScrollShadow>x</ScrollShadow>);
    expect(container.firstChild).toBeInTheDocument();
  });
});
