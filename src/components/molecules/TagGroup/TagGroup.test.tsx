import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { TagGroup } from './TagGroup';

describe('TagGroup', () => {
  it('renders tags', () => {
    render(
      <TagGroup aria-label="Filters">
        <TagGroup.List>
          <TagGroup.Tag id="a">A</TagGroup.Tag>
        </TagGroup.List>
      </TagGroup>,
    );
    expect(screen.getByText('A')).toBeInTheDocument();
  });
});
