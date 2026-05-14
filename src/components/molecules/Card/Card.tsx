import { forwardRef } from 'react';
import classes from './Card.module.css';

export type CardVariant = 'elevated' | 'outlined' | 'flat';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  interactive?: boolean;
}

const CardRoot = forwardRef<HTMLDivElement, CardProps>(function Card(
  { variant = 'elevated', interactive, className, ...rest },
  ref,
) {
  return (
    <div
      ref={ref}
      data-variant={variant}
      data-interactive={interactive || undefined}
      className={[classes.root, className].filter(Boolean).join(' ')}
      {...rest}
    />
  );
});

CardRoot.displayName = 'Card';

export const CardHeader = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  function CardHeader({ className, ...rest }, ref) {
    return (
      <div
        ref={ref}
        className={[classes.header, className].filter(Boolean).join(' ')}
        {...rest}
      />
    );
  },
);
CardHeader.displayName = 'Card.Header';

export const CardTitle = forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
  function CardTitle({ className, ...rest }, ref) {
    return (
      <h3
        ref={ref}
        className={[classes.title, className].filter(Boolean).join(' ')}
        {...rest}
      />
    );
  },
);
CardTitle.displayName = 'Card.Title';

export const CardDescription = forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  function CardDescription({ className, ...rest }, ref) {
    return (
      <p
        ref={ref}
        className={[classes.description, className].filter(Boolean).join(' ')}
        {...rest}
      />
    );
  },
);
CardDescription.displayName = 'Card.Description';

export const CardContent = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  function CardContent({ className, ...rest }, ref) {
    return (
      <div
        ref={ref}
        className={[classes.content, className].filter(Boolean).join(' ')}
        {...rest}
      />
    );
  },
);
CardContent.displayName = 'Card.Content';

export const CardFooter = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  function CardFooter({ className, ...rest }, ref) {
    return (
      <div
        ref={ref}
        className={[classes.footer, className].filter(Boolean).join(' ')}
        {...rest}
      />
    );
  },
);
CardFooter.displayName = 'Card.Footer';

export const Card = Object.assign(CardRoot, {
  Header: CardHeader,
  Title: CardTitle,
  Description: CardDescription,
  Content: CardContent,
  Footer: CardFooter,
});
