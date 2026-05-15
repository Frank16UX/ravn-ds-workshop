import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { ToggleButton } from '../../atoms/ToggleButton';
import { ToggleButtonGroup } from './ToggleButtonGroup';

describe('ToggleButtonGroup', () => {
  it('renders buttons', () => {
    render(
      <ToggleButtonGroup>
        <ToggleButton id="a">A</ToggleButton>
        <ToggleButton id="b">B</ToggleButton>
      </ToggleButtonGroup>,
    );
    expect(screen.getByRole('radiogroup')).toBeInTheDocument();
    expect(screen.getAllByRole('radio')).toHaveLength(2);
  });
});
