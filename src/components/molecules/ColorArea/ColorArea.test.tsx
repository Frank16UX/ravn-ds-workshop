import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { parseColor } from 'react-aria-components';
import { ColorArea } from './ColorArea';

describe('ColorArea', () => {
  it('renders without crashing', () => {
    const { container } = render(
      <ColorArea defaultValue={parseColor('hsb(0, 100%, 100%)')} />,
    );
    expect(container.firstChild).toBeInTheDocument();
  });
});
