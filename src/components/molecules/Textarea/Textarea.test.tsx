import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { TextField } from 'react-aria-components';
import { Textarea } from './Textarea';

describe('Textarea', () => {
  it('renders a textarea', () => {
    const { container } = render(
      <TextField>
        <Textarea aria-label="Message" />
      </TextField>,
    );
    expect(container.querySelector('textarea')).toBeInTheDocument();
  });
});
