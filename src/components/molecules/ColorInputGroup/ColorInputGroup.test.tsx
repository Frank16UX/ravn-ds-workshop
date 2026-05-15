import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { ColorInputGroup } from './ColorInputGroup';

describe('ColorInputGroup', () => {
  it('renders label and children', () => {
    render(
      <ColorInputGroup label="Brand">
        <input aria-label="x" />
      </ColorInputGroup>,
    );
    expect(screen.getByText('Brand')).toBeInTheDocument();
  });
});
