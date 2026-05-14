/**
 * react-aria-components accepts `className` as either a string or a render-prop
 * function `(values) => string`. Our wrappers always want to prepend a CSS
 * Module class while letting the consumer pass either form.
 */
export function composeRenderPropsClassName<P>(
  userClassName: string | ((values: P) => string) | undefined,
  ourClassName: string | undefined,
): string | ((values: P) => string) {
  const ours = ourClassName ?? '';
  if (typeof userClassName === 'function') {
    return (values) => [ours, userClassName(values)].filter(Boolean).join(' ');
  }
  return [ours, userClassName].filter(Boolean).join(' ');
}

/** Plain class joiner for non-render-prop wrappers. */
export function cx(
  ...classes: Array<string | false | null | undefined>
): string {
  return classes.filter(Boolean).join(' ');
}
