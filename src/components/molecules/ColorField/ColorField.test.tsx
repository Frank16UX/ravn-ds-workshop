import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Input } from '../Input';
import { Label } from '../../atoms/Label';
import { ColorField } from './ColorField';

describe('ColorField', () => {
  it('renders input', () => {
    const { container } = render(
      <ColorField>
        <Label>Color</Label>
        <Input />
      </ColorField>,
    );
    expect(container.querySelector('input')).toBeInTheDocument();
  });
});
