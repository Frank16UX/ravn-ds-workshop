import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Drawer } from './Drawer';

describe('Drawer', () => {
  it('renders content when open', () => {
    render(<Drawer isOpen>drawer body</Drawer>);
    expect(screen.getByText('drawer body')).toBeInTheDocument();
  });
});
