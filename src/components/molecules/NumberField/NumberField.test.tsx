import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Input } from '../Input';
import { Label } from '../../atoms/Label';
import { NumberField } from './NumberField';

describe('NumberField', () => {
  it('renders', () => {
    const { container } = render(
      <NumberField>
        <Label>Qty</Label>
        <Input />
      </NumberField>,
    );
    expect(container.querySelector('input')).toBeInTheDocument();
  });
});
