import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Switch } from '../../atoms/Switch';
import { SwitchGroup } from './SwitchGroup';

describe('SwitchGroup', () => {
  it('renders group with switches', () => {
    render(
      <SwitchGroup label="Prefs">
        <Switch>A</Switch>
      </SwitchGroup>,
    );
    expect(screen.getByText('Prefs')).toBeInTheDocument();
    expect(screen.getByRole('switch')).toBeInTheDocument();
  });
});
