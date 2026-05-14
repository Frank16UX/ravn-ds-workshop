import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Form } from './Form';

describe('Form', () => {
  it('renders form element', () => {
    const { container } = render(<Form>children</Form>);
    expect(container.querySelector('form')).toBeInTheDocument();
  });
});
