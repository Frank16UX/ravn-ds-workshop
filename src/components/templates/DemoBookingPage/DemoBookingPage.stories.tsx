import type { Meta, StoryObj } from '@storybook/react-vite';
import { DemoBookingPage } from './DemoBookingPage';

const meta = {
  title: 'Templates/Demo Booking Page',
  component: DemoBookingPage,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Scheduling confirmation page composed entirely from existing design system ' +
          'components — Avatar, Text, ToggleButtonGroup, TextField, Input, Textarea, ' +
          'Link and Button. The card is a container query context, so the two-pane ' +
          'layout collapses to a single column based on the card width rather than the ' +
          'viewport.',
      },
    },
  },
  argTypes: {
    organizer: { control: 'text' },
    eventTitle: { control: 'text' },
    description: { control: 'text' },
    avatarSrc: { control: 'text' },
    date: { control: 'text' },
    timeRange: { control: 'text' },
    duration: { control: 'text' },
    platform: { control: 'text' },
    timezone: { control: 'text' },
    onBack: { action: 'back' },
    onConfirm: { action: 'confirm' },
    onDurationChange: { action: 'durationChange' },
  },
} satisfies Meta<typeof DemoBookingPage>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Matches the Figma mockup at desktop width. */
export const Default: Story = {};

/**
 * Narrow viewport — the card's container query collapses both panes into a
 * single column and drops the desktop top padding.
 */
export const Stacked: Story = {
  parameters: {
    viewport: { defaultViewport: 'mobile1' },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 420, margin: '0 auto' }}>
        <Story />
      </div>
    ),
  ],
};

/** Longer content and a third duration option, to check the layout stretches. */
export const LongContent: Story = {
  args: {
    organizer: 'RAVN Design Systems',
    eventTitle: 'Design system onboarding',
    description:
      'A walkthrough of the token pipeline, component inventory and contribution ' +
      'workflow, plus time at the end for questions from your team.',
    date: 'Thursday, September 4, 2025',
    timeRange: '10:00 AM – 10:45 AM',
    duration: '45min',
    platform: 'Google Meet',
    timezone: 'America/Los_Angeles',
    durationOptions: [
      { id: '15m', label: '15m' },
      { id: '30m', label: '30m' },
      { id: '45m', label: '45m' },
    ],
    defaultSelectedDuration: '45m',
  },
};
