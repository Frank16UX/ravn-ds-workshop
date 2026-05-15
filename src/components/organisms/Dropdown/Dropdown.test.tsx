import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Menu } from '../Menu';
import { Dropdown } from './Dropdown';

describe('Dropdown', () => {
  it('renders the trigger', () => {
    render(
      <Dropdown trigger={<Dropdown.Trigger>Open</Dropdown.Trigger>}>
        <Menu aria-label="m">
          <Menu.Item id="a">A</Menu.Item>
        </Menu>
      </Dropdown>,
    );
    expect(screen.getByRole('button', { name: /open/i })).toBeInTheDocument();
  });
});
