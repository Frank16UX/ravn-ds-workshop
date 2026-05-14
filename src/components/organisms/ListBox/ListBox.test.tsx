import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { ListBox } from './ListBox';

describe('ListBox', () => {
  it('renders listbox role', () => {
    render(
      <ListBox aria-label="Test">
        <ListBox.Item id="a">A</ListBox.Item>
      </ListBox>,
    );
    expect(screen.getByRole('listbox')).toBeInTheDocument();
  });
});
