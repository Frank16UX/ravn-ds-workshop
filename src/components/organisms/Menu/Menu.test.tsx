import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Button } from '../../atoms/Button';
import { Menu, MenuTrigger } from './Menu';

describe('Menu', () => {
  it('renders trigger', () => {
    render(
      <MenuTrigger>
        <Button>Open</Button>
        <Menu.Popover>
          <Menu aria-label="Menu">
            <Menu.Item id="a">A</Menu.Item>
          </Menu>
        </Menu.Popover>
      </MenuTrigger>,
    );
    expect(screen.getByRole('button', { name: 'Open' })).toBeInTheDocument();
  });
});
