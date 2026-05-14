import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Select } from './Select';

describe('Select', () => {
  it('renders trigger button', () => {
    render(
      <Select aria-label="Pick">
        <Select.Trigger />
        <Select.Popover>
          <Select.ListBox>
            <Select.Item id="a">A</Select.Item>
          </Select.ListBox>
        </Select.Popover>
      </Select>,
    );
    expect(screen.getByRole('button')).toBeInTheDocument();
  });
});
