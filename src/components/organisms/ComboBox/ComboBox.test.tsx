import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Input } from '../../molecules/Input';
import { Label } from '../../atoms/Label';
import { ComboBox } from './ComboBox';

describe('ComboBox', () => {
  it('renders an input', () => {
    const { container } = render(
      <ComboBox>
        <Label>X</Label>
        <Input />
      </ComboBox>,
    );
    expect(container.querySelector('input')).toBeInTheDocument();
  });
});
