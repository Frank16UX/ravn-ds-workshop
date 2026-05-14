import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Avatar } from './Avatar';

describe('Avatar', () => {
  it('renders initials from name', () => {
    render(<Avatar name="Frank Perez" />);
    expect(screen.getByText('FP')).toBeInTheDocument();
  });
});
