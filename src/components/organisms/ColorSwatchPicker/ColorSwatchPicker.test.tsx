import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { ColorSwatchPicker } from './ColorSwatchPicker';

describe('ColorSwatchPicker', () => {
  it('renders items', () => {
    const { container } = render(
      <ColorSwatchPicker aria-label="C">
        <ColorSwatchPicker.Item color="#0ea5e9" />
        <ColorSwatchPicker.Item color="#22c55e" />
      </ColorSwatchPicker>,
    );
    expect(container.firstChild).toBeInTheDocument();
  });
});
