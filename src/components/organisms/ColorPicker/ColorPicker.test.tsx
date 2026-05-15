import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { ColorPicker } from './ColorPicker';

describe('ColorPicker', () => {
  it('renders children', () => {
    const { container } = render(
      <ColorPicker>
        <span>swatch</span>
      </ColorPicker>,
    );
    expect(container.firstChild).toBeInTheDocument();
  });
});
