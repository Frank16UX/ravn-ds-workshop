import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { ErrorMessage } from './ErrorMessage';

describe('ErrorMessage', () => {
  it('renders with role alert', () => {
    render(<ErrorMessage>Oops</ErrorMessage>);
    expect(screen.getByRole('alert')).toHaveTextContent('Oops');
  });
});
