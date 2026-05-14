import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { TextField } from 'react-aria-components';
import { Input } from './Input';

describe('Input', () => {
  it('renders inside a TextField', () => {
    const { container } = render(
      <TextField>
        <Input aria-label="Field" />
      </TextField>,
    );
    expect(container.querySelector('input')).toBeInTheDocument();
  });
});
