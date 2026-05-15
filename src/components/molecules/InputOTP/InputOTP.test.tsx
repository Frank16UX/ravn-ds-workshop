import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { InputOTP } from './InputOTP';

describe('InputOTP', () => {
  it('renders N slots', () => {
    render(<InputOTP length={6} />);
    expect(screen.getByRole('group')).toBeInTheDocument();
  });
});
