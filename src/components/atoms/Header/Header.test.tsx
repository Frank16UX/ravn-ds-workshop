import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Header } from './Header';

describe('Header', () => {
  it('renders an h2 by default', () => {
    render(<Header>Hi</Header>);
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Hi');
  });
});
