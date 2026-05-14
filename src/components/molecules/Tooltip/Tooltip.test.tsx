import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Button } from '../../atoms/Button';
import { Tooltip, TooltipTrigger } from './Tooltip';

describe('Tooltip', () => {
  it('renders trigger', () => {
    const { container } = render(
      <TooltipTrigger>
        <Button>Trigger</Button>
        <Tooltip>Tip</Tooltip>
      </TooltipTrigger>,
    );
    expect(container.querySelector('button')).toBeInTheDocument();
  });
});
