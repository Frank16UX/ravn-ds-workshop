import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Pagination } from './Pagination';

describe('Pagination', () => {
  it('renders navigation', () => {
    render(<Pagination page={1} total={5} />);
    expect(screen.getByRole('navigation', { name: 'Pagination' })).toBeInTheDocument();
  });
});
