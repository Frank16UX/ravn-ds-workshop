import { forwardRef } from 'react';
import {
  Disclosure as AriaDisclosure,
  DisclosurePanel,
  DisclosureGroup as AriaDisclosureGroup,
  Button,
  Heading,
  type DisclosureProps as AriaDisclosureProps,
  type DisclosureGroupProps as AriaDisclosureGroupProps,
  type DisclosurePanelProps,
  type ButtonProps,
} from 'react-aria-components';
import { composeRenderPropsClassName } from '../../../utils/composeRenderPropsClassName';
import classes from './Disclosure.module.css';

export interface DisclosureProps extends AriaDisclosureProps {}

const DisclosureRoot = forwardRef<HTMLDivElement, DisclosureProps>(
  function Disclosure({ className, ...rest }, ref) {
    return (
      <AriaDisclosure
        ref={ref}
        className={composeRenderPropsClassName(className, classes.root)}
        {...rest}
      />
    );
  },
);
DisclosureRoot.displayName = 'Disclosure';

export const DisclosureTrigger = forwardRef<HTMLButtonElement, ButtonProps>(
  function DisclosureTrigger({ className, children, ...rest }, ref) {
    return (
      <Heading className={classes.heading}>
        <Button
          ref={ref}
          slot="trigger"
          className={composeRenderPropsClassName(className, classes.trigger)}
          {...rest}
        >
          {(rp) => (
            <>
              <span className={classes.label}>
                {typeof children === 'function' ? children(rp) : children}
              </span>
              <svg viewBox="0 0 16 16" className={classes.chevron} width={14} height={14}>
                <path
                  d="M4 6l4 4 4-4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </>
          )}
        </Button>
      </Heading>
    );
  },
);
DisclosureTrigger.displayName = 'Disclosure.Trigger';

export const DisclosureContent = forwardRef<HTMLDivElement, DisclosurePanelProps>(
  function DisclosureContent({ className, ...rest }, ref) {
    return (
      <DisclosurePanel
        ref={ref}
        className={[classes.panel, className].filter(Boolean).join(' ')}
        {...rest}
      />
    );
  },
);
DisclosureContent.displayName = 'Disclosure.Content';

export interface DisclosureGroupProps extends AriaDisclosureGroupProps {}

export const DisclosureGroup = forwardRef<HTMLDivElement, DisclosureGroupProps>(
  function DisclosureGroup({ className, ...rest }, ref) {
    return (
      <AriaDisclosureGroup
        ref={ref}
        className={composeRenderPropsClassName(className, classes.group)}
        {...rest}
      />
    );
  },
);
DisclosureGroup.displayName = 'DisclosureGroup';

export const Disclosure = Object.assign(DisclosureRoot, {
  Trigger: DisclosureTrigger,
  Content: DisclosureContent,
});

/** Accordion is just a styled DisclosureGroup. */
export const Accordion = DisclosureGroup;
