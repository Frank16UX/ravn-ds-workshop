import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { TextField } from '../TextField';
import { Input } from '../Input';
import { FieldError } from './FieldError';

describe('FieldError', () => {
  it('renders inside TextField', () => {
    render(
      <TextField isInvalid>
        <Input aria-label="x" />
        <FieldError>err</FieldError>
      </TextField>,
    );
    expect(screen.getByText('err')).toBeInTheDocument();
  });
});
