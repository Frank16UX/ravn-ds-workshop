import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { TextField } from './TextField';
import { Input } from '../Input';
import { Label } from '../../atoms/Label';

describe('TextField', () => {
  it('wires label to input', () => {
    render(
      <TextField>
        <Label>Username</Label>
        <Input />
      </TextField>,
    );
    expect(screen.getByLabelText('Username')).toBeInTheDocument();
  });
});
