import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Input } from '../Input';
import { Label } from '../../atoms/Label';
import { SearchField } from './SearchField';

describe('SearchField', () => {
  it('renders a searchbox', () => {
    render(
      <SearchField>
        <Label>Search</Label>
        <Input />
      </SearchField>,
    );
    expect(screen.getByRole('searchbox')).toBeInTheDocument();
  });
});
