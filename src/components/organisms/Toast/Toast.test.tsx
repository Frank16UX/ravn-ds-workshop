import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { ToastProvider } from './Toast';

describe('ToastProvider', () => {
  it('renders without crashing', () => {
    const { container } = render(<ToastProvider />);
    expect(container).toBeInTheDocument();
  });
});
