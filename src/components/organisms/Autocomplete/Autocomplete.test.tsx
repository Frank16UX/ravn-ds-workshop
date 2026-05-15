import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Input } from '../../molecules/Input';
import { Label } from '../../atoms/Label';
import { Autocomplete } from './Autocomplete';

describe('Autocomplete', () => {
  it('renders an input', () => {
    const { container } = render(
      <Autocomplete>
        <Label>X</Label>
        <Input />
      </Autocomplete>,
    );
    expect(container.querySelector('input')).toBeInTheDocument();
  });
});
