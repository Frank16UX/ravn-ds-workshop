import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Calendar } from './Calendar';

describe('Calendar', () => {
  it('renders an application or group role', () => {
    render(<Calendar aria-label="Date" />);
    expect(screen.getByRole('application')).toBeInTheDocument();
  });
});
