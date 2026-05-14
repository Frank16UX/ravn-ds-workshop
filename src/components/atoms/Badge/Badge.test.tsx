import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Badge } from './Badge';

describe('Badge', () => {
  it('renders content and child', () => {
    render(
      <Badge content="3">
        <span>Avatar</span>
      </Badge>,
    );
    expect(screen.getByText('Avatar')).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
  });
});
