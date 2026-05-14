import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Disclosure } from './Disclosure';

describe('Disclosure', () => {
  it('renders trigger and panel', () => {
    render(
      <Disclosure>
        <Disclosure.Trigger>Click</Disclosure.Trigger>
        <Disclosure.Content>Body</Disclosure.Content>
      </Disclosure>,
    );
    expect(screen.getByRole('button', { name: 'Click' })).toBeInTheDocument();
  });
});
