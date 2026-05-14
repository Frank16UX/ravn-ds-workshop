import { forwardRef } from 'react';
import classes from './Text.module.css';

export type TextVariant =
  | 'heading-1'
  | 'heading-2'
  | 'heading-3'
  | 'heading-4'
  | 'body-base'
  | 'body-base-medium'
  | 'body-sm'
  | 'body-sm-medium'
  | 'body-xs'
  | 'body-xs-medium';

export type TextColor =
  | 'default'
  | 'muted'
  | 'accent'
  | 'success'
  | 'warning'
  | 'danger'
  | 'inherit';

type AsProp = 'p' | 'span' | 'div' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

export interface TextProps
  extends Omit<React.HTMLAttributes<HTMLElement>, 'color'> {
  variant?: TextVariant;
  color?: TextColor;
  as?: AsProp;
}

const VARIANT_CLASS: Record<TextVariant, string | undefined> = {
  'heading-1': classes.heading1,
  'heading-2': classes.heading2,
  'heading-3': classes.heading3,
  'heading-4': classes.heading4,
  'body-base': classes.bodyBase,
  'body-base-medium': classes.bodyBaseMedium,
  'body-sm': classes.bodySm,
  'body-sm-medium': classes.bodySmMedium,
  'body-xs': classes.bodyXs,
  'body-xs-medium': classes.bodyXsMedium,
};

export const Text = forwardRef<HTMLElement, TextProps>(function Text(
  { variant = 'body-base', color = 'inherit', as = 'p', className, children, ...rest },
  ref,
) {
  const Tag = as as 'p';
  return (
    <Tag
      ref={ref as React.Ref<HTMLParagraphElement>}
      data-color={color}
      className={[classes.root, VARIANT_CLASS[variant], className]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {children}
    </Tag>
  );
});

Text.displayName = 'Text';
