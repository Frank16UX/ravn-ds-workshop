import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Alert } from './Alert';

describe('Alert', () => {
  it('renders with role alert', () => {
    render(<Alert title="Hi" />);
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });
});
