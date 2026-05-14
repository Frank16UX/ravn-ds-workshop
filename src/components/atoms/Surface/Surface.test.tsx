import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Surface } from './Surface';

describe('Surface', () => {
  it('renders without crashing', () => {
    const { container } = render(<Surface>Hi</Surface>);
    expect(container.firstChild).toBeInTheDocument();
  });
});
