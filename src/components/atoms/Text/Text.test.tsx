import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Text } from './Text';

describe('Text', () => {
  it('renders children with default tag', () => {
    render(<Text>Hello</Text>);
    expect(screen.getByText('Hello').tagName).toBe('P');
  });

  it('supports as prop', () => {
    render(<Text as="h2">Title</Text>);
    expect(screen.getByText('Title').tagName).toBe('H2');
  });
});
