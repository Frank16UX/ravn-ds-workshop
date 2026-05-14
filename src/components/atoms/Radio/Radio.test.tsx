import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Radio, RadioGroup } from './Radio';

describe('Radio', () => {
  it('renders radios in a group', () => {
    render(
      <RadioGroup aria-label="Pick one">
        <Radio value="a">A</Radio>
        <Radio value="b">B</Radio>
      </RadioGroup>,
    );
    expect(screen.getByRole('radiogroup')).toBeInTheDocument();
    expect(screen.getAllByRole('radio')).toHaveLength(2);
  });
});
