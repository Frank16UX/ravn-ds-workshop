import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Link } from './Link';

describe('Link', () => {
  it('renders an anchor', () => {
    render(<Link href="#test">Click</Link>);
    const link = screen.getByRole('link', { name: 'Click' });
    expect(link).toHaveAttribute('href', '#test');
  });

  it('adds external attrs when isExternal', () => {
    render(
      <Link href="https://example.com" isExternal>
        Out
      </Link>,
    );
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });
});
