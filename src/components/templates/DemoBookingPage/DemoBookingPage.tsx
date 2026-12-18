import { forwardRef, useState, type ReactNode } from 'react';
import { Calendar, ChevronDown, Clock, Globe, Video } from '@gravity-ui/icons';
import { Avatar } from '../../atoms/Avatar';
import { Button } from '../../atoms/Button';
import { Label } from '../../atoms/Label';
import { Link } from '../../atoms/Link';
import { Text } from '../../atoms/Text';
import { ToggleButton } from '../../atoms/ToggleButton';
import { Input } from '../../molecules/Input';
import { TextField } from '../../molecules/TextField';
import { Textarea } from '../../molecules/Textarea';
import { ToggleButtonGroup } from '../../molecules/ToggleButtonGroup';
import classes from './DemoBookingPage.module.css';

export interface BookingDurationOption {
  /** Value reported by `onDurationChange`. */
  id: string;
  /** Visible text, e.g. `15m`. */
  label: string;
}

export interface BookingFormValues {
  name: string;
  email: string;
  notes: string;
}

export interface DemoBookingPageProps
  extends Omit<
    React.HTMLAttributes<HTMLDivElement>,
    /* `onDurationChange` shadows the DOM media event of the same name. */
    'onSubmit' | 'onDurationChange'
  > {
  /** Organisation or host shown above the event title. */
  organizer?: string;
  /** Event title. */
  eventTitle?: string;
  /** Short blurb under the title. */
  description?: string;
  /** Host avatar image. Falls back to the organizer's initials when omitted. */
  avatarSrc?: string;
  /** Long-form date, e.g. `Wednesday, June 15, 2025`. */
  date?: string;
  /** Start–end window, rendered under the date. */
  timeRange?: string;
  /** Human-readable length, e.g. `15min`. */
  duration?: string;
  /** Meeting platform, e.g. `Zoom`. */
  platform?: string;
  /** IANA timezone label. */
  timezone?: string;
  /** Selectable meeting lengths. */
  durationOptions?: BookingDurationOption[];
  /** Controlled selected duration id. */
  selectedDuration?: string;
  /** Uncontrolled initial duration id. */
  defaultSelectedDuration?: string;
  onDurationChange?: (id: string) => void;
  termsHref?: string;
  privacyHref?: string;
  onBack?: () => void;
  onConfirm?: (values: BookingFormValues) => void;
}

const DEFAULT_DURATIONS: BookingDurationOption[] = [
  { id: '15m', label: '15m' },
  { id: '30m', label: '30m' },
];

function DetailRow({
  icon,
  children,
  align = 'center',
  trailing,
}: {
  icon: ReactNode;
  children: ReactNode;
  align?: 'center' | 'start';
  trailing?: ReactNode;
}) {
  return (
    <div className={classes.detailRow} data-align={align}>
      <span className={classes.detailIcon} aria-hidden="true">
        {icon}
      </span>
      <Text variant="body-xs-medium" color="muted">
        {children}
      </Text>
      {trailing}
    </div>
  );
}

export const DemoBookingPage = forwardRef<HTMLDivElement, DemoBookingPageProps>(
  function DemoBookingPage(
    {
      organizer = 'RAVN',
      eventTitle = 'Demo call',
      description = 'Lorem ipsum dolor sit amet cons ectetur. Turpis gravida eget felis senectus eleifend.',
      avatarSrc,
      date = 'Wednesday, June 15, 2025',
      timeRange = '2:00 PM – 2:15 PM',
      duration = '15min',
      platform = 'Zoom',
      timezone = 'America/Argentina/Buenos Aires',
      durationOptions = DEFAULT_DURATIONS,
      selectedDuration,
      defaultSelectedDuration,
      onDurationChange,
      termsHref = '#',
      privacyHref = '#',
      onBack,
      onConfirm,
      className,
      ...rest
    },
    ref,
  ) {
    const [values, setValues] = useState<BookingFormValues>({
      name: '',
      email: '',
      notes: '',
    });

    const fallbackDuration =
      defaultSelectedDuration ?? durationOptions[0]?.id ?? '';
    const [internalDuration, setInternalDuration] = useState(fallbackDuration);
    const activeDuration = selectedDuration ?? internalDuration;

    const setField = (field: keyof BookingFormValues) => (value: string) =>
      setValues((current) => ({ ...current, [field]: value }));

    return (
      <div
        ref={ref}
        className={[classes.page, className].filter(Boolean).join(' ')}
        {...rest}
      >
        <section className={classes.card} aria-label={`Book ${eventTitle}`}>
          <div className={classes.elements}>
            <div className={classes.summary}>
              <div className={classes.identity}>
                <Avatar
                  className={classes.avatar}
                  src={avatarSrc}
                  name={organizer}
                  size="sm"
                />
                <div className={classes.heading}>
                  <div>
                    <Text variant="body-xs-medium" color="muted">
                      {organizer}
                    </Text>
                    <Text as="h1" variant="heading-4">
                      {eventTitle}
                    </Text>
                  </div>
                  <Text variant="body-xs" color="muted">
                    {description}
                  </Text>
                  <div className={classes.details}>
                    <DetailRow icon={<Calendar width={16} height={16} />} align="start">
                      {date}
                      <br />
                      {timeRange}
                    </DetailRow>
                    <DetailRow icon={<Clock width={16} height={16} />}>
                      {duration}
                    </DetailRow>
                    <DetailRow icon={<Video width={16} height={16} />}>
                      {platform}
                    </DetailRow>
                    <DetailRow
                      icon={<Globe width={16} height={16} />}
                      trailing={
                        <ChevronDown
                          className={classes.timezoneChevron}
                          width={12}
                          height={12}
                          aria-hidden="true"
                        />
                      }
                    >
                      {timezone}
                    </DetailRow>
                  </div>
                </div>
              </div>

              <ToggleButtonGroup
                className={classes.durations}
                selectionMode="single"
                disallowEmptySelection
                aria-label="Meeting length"
                selectedKeys={[activeDuration]}
                onSelectionChange={(keys) => {
                  const next = [...keys][0];
                  if (typeof next !== 'string') return;
                  setInternalDuration(next);
                  onDurationChange?.(next);
                }}
              >
                {durationOptions.map((option) => (
                  <ToggleButton key={option.id} id={option.id} size="sm">
                    {option.label}
                  </ToggleButton>
                ))}
              </ToggleButtonGroup>
            </div>

            <div className={classes.form}>
              <TextField
                isRequired
                value={values.name}
                onChange={setField('name')}
              >
                <Label className={classes.label}>
                  Your name
                  <span className={classes.required} aria-hidden="true">
                    *
                  </span>
                </Label>
                <Input variant="secondary" inputSize="sm" placeholder="John" />
              </TextField>

              <TextField
                isRequired
                type="email"
                value={values.email}
                onChange={setField('email')}
              >
                <Label className={classes.label}>
                  Your email
                  <span className={classes.required} aria-hidden="true">
                    *
                  </span>
                </Label>
                <Input
                  variant="secondary"
                  inputSize="sm"
                  placeholder="name@email.com"
                />
              </TextField>

              <TextField value={values.notes} onChange={setField('notes')}>
                <Label className={classes.label}>Additional notes</Label>
                <Textarea variant="secondary" className={classes.notes} />
              </TextField>

              <Text variant="body-xs" className={classes.legal}>
                By proceeding you agree to our{' '}
                <Link
                  className={classes.legalLink}
                  href={termsHref}
                  size="sm"
                  underline="hover"
                >
                  Terms
                </Link>{' '}
                and{' '}
                <Link
                  className={classes.legalLink}
                  href={privacyHref}
                  size="sm"
                  underline="hover"
                >
                  Privacy Policy
                </Link>
                .
              </Text>
            </div>
          </div>

          <div className={classes.actions}>
            {/* `tertiary` is the neutral filled pill; `secondary` is accent-soft. */}
            <Button variant="tertiary" size="sm" onPress={() => onBack?.()}>
              Back
            </Button>
            <Button variant="primary" size="sm" onPress={() => onConfirm?.(values)}>
              Confirm
            </Button>
          </div>
        </section>
      </div>
    );
  },
);

DemoBookingPage.displayName = 'DemoBookingPage';
