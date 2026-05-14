import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Tabs } from './Tabs';

describe('Tabs', () => {
  it('renders tablist and tabs', () => {
    render(
      <Tabs>
        <Tabs.List aria-label="Tabs">
          <Tabs.Tab id="a">A</Tabs.Tab>
          <Tabs.Tab id="b">B</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel id="a">Panel A</Tabs.Panel>
        <Tabs.Panel id="b">Panel B</Tabs.Panel>
      </Tabs>,
    );
    expect(screen.getByRole('tablist')).toBeInTheDocument();
    expect(screen.getAllByRole('tab')).toHaveLength(2);
  });
});
