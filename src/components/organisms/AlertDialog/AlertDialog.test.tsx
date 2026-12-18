import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { AlertDialog } from './AlertDialog';

describe('AlertDialog', () => {
  it('renders title when open', () => {
    render(
      <AlertDialog isOpen title="Title">
        Body
      </AlertDialog>,
    );
    expect(screen.getByText('Title')).toBeInTheDocument();
    expect(screen.getByRole('alertdialog')).toBeInTheDocument();
  });
});
