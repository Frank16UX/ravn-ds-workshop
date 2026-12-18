import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { DemoBookingPage } from './DemoBookingPage';

describe('DemoBookingPage', () => {
  it('renders the event summary from props', () => {
    render(
      <DemoBookingPage
        organizer="RAVN"
        eventTitle="Demo call"
        date="Wednesday, June 15, 2025"
        platform="Zoom"
      />,
    );

    expect(
      screen.getByRole('heading', { level: 1, name: 'Demo call' }),
    ).toBeInTheDocument();
    expect(screen.getByText('RAVN')).toBeInTheDocument();
    expect(screen.getByText('Zoom')).toBeInTheDocument();
    expect(screen.getByText(/Wednesday, June 15, 2025/)).toBeInTheDocument();
  });

  it('marks name and email as required and notes as optional', () => {
    render(<DemoBookingPage />);

    expect(screen.getByLabelText(/Your name/)).toBeRequired();
    expect(screen.getByLabelText(/Your email/)).toBeRequired();
    expect(screen.getByLabelText('Additional notes')).not.toBeRequired();
  });

  it('selects a duration and reports the change', async () => {
    const user = userEvent.setup();
    const onDurationChange = vi.fn();
    render(<DemoBookingPage onDurationChange={onDurationChange} />);

    const thirty = screen.getByRole('radio', { name: '30m' });
    await user.click(thirty);

    expect(onDurationChange).toHaveBeenCalledWith('30m');
    expect(thirty).toHaveAttribute('data-selected');
  });

  it('passes the entered values to onConfirm', async () => {
    const user = userEvent.setup();
    const onConfirm = vi.fn();
    render(<DemoBookingPage onConfirm={onConfirm} />);

    await user.type(screen.getByLabelText(/Your name/), 'Ada');
    await user.type(screen.getByLabelText(/Your email/), 'ada@example.com');
    await user.type(screen.getByLabelText('Additional notes'), 'Looking forward.');
    await user.click(screen.getByRole('button', { name: 'Confirm' }));

    expect(onConfirm).toHaveBeenCalledWith({
      name: 'Ada',
      email: 'ada@example.com',
      notes: 'Looking forward.',
    });
  });

  it('calls onBack from the Back button', async () => {
    const user = userEvent.setup();
    const onBack = vi.fn();
    render(<DemoBookingPage onBack={onBack} />);

    await user.click(screen.getByRole('button', { name: 'Back' }));

    expect(onBack).toHaveBeenCalledTimes(1);
  });
});
