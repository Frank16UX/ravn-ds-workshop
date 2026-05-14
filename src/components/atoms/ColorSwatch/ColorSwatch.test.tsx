import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { parseColor } from 'react-aria-components';
import { ColorSwatch } from './ColorSwatch';

describe('ColorSwatch', () => {
  it('renders without crashing', () => {
    const { container } = render(<ColorSwatch color={parseColor('#0ea5e9')} />);
    expect(container.firstChild).toBeInTheDocument();
  });
});
