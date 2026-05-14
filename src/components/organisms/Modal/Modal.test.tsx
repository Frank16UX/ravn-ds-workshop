import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Modal } from './Modal';

describe('Modal', () => {
  it('renders body content when open', () => {
    render(
      <Modal isOpen>
        <Modal.Body>Hello</Modal.Body>
      </Modal>,
    );
    expect(screen.getByText('Hello')).toBeInTheDocument();
  });
});
