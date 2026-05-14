import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Fieldset } from './Fieldset';

describe('Fieldset', () => {
  it('renders legend', () => {
    render(<Fieldset legend="Group">body</Fieldset>);
    expect(screen.getByText('Group')).toBeInTheDocument();
  });
});
