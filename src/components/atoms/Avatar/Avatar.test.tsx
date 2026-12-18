import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Avatar } from './Avatar';

describe('Avatar', () => {
  it('renders initials from name', () => {
    render(<Avatar name="Frank Perez" />);
    expect(screen.getByText('FP')).toBeInTheDocument();
  });

  it('renders a profile image when a source URL is provided', () => {
    const src =
      'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=192&q=80';

    render(<Avatar src={src} alt="Frank Perez" />);

    expect(screen.getByRole('img', { name: 'Frank Perez' })).toHaveAttribute(
      'src',
      src,
    );
  });
});
