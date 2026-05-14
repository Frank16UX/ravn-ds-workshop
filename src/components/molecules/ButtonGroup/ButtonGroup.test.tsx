import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { ButtonGroup } from './ButtonGroup';

describe('ButtonGroup', () => {
  it('renders with role group', () => {
    render(<ButtonGroup>children</ButtonGroup>);
    expect(screen.getByRole('group')).toBeInTheDocument();
  });
});
