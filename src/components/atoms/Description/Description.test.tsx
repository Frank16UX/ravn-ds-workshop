import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Description } from './Description';

describe('Description', () => {
  it('renders children', () => {
    render(<Description>Hint</Description>);
    expect(screen.getByText('Hint')).toBeInTheDocument();
  });
});
