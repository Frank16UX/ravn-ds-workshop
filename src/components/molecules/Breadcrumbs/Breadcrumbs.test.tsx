import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Breadcrumbs } from './Breadcrumbs';

describe('Breadcrumbs', () => {
  it('renders items', () => {
    render(
      <Breadcrumbs>
        <Breadcrumbs.Item>Home</Breadcrumbs.Item>
      </Breadcrumbs>,
    );
    expect(screen.getByText('Home')).toBeInTheDocument();
  });
});
