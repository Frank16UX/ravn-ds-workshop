import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { DialogTrigger, Dialog } from 'react-aria-components';
import { Button } from '../../atoms/Button';
import { Popover } from './Popover';

describe('Popover', () => {
  it('renders trigger', () => {
    render(
      <DialogTrigger>
        <Button>Open</Button>
        <Popover>
          <Dialog>content</Dialog>
        </Popover>
      </DialogTrigger>,
    );
    expect(screen.getByRole('button', { name: 'Open' })).toBeInTheDocument();
  });
});
