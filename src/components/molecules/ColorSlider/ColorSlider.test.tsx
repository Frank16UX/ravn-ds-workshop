import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { parseColor } from 'react-aria-components';
import { ColorSlider } from './ColorSlider';

describe('ColorSlider', () => {
  it('renders without crashing', () => {
    const { container } = render(
      <ColorSlider defaultValue={parseColor('hsl(0, 100%, 50%)')} channel="hue" />,
    );
    expect(container.firstChild).toBeInTheDocument();
  });
});
