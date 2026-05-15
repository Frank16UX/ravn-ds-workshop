# Port HeroUI Components into ravn-ds-workshop

## Context

`ravn-ds-workshop` is a fresh component library scaffold with the token pipeline, Storybook 10, Vitest, and CSS Module conventions all wired up — but **zero components implemented** (only README placeholders in `src/components/{atoms,molecules,organisms}/`). The user needs a full set of components by tomorrow for a workshop, and `@heroui/react` (installed locally at `/Users/franklinperez/Downloads/Coding Projects/heroUI/node_modules/@heroui`) is the reference to port from.

The ports must:
- Use **this project's semantic CSS tokens** (`var(--accent-*)`, `var(--space-*)`, `var(--radius-*)`, `composes: text-styles-* from global;`) — **never** Tailwind, `tailwind-variants`, hardcoded values, or `var(--palette-*)`.
- Match the **atoms/molecules/organisms** file structure used for `Button` (TSX + `.module.css` + `.stories.tsx` + `.test.tsx` + `index.ts`).
- Wrap **`react-aria-components`** primitives where HeroUI does, preserving keyboard nav, focus management, ARIA, RTL, etc.
- Mirror HeroUI's **compound component API** (`<Card.Header>`, `<Select.Trigger>`, `<Modal.Body>`, etc.) so docs/migration from HeroUI feels natural.
- Ship one **smoke test** per component (renders without crashing, accepts `className`).
- Be re-exported from `src/index.ts`.

This work is **batched** so the user can land components incrementally, ship something useful by tomorrow, and continue filling in the long tail (Calendar, DatePicker, Table, ColorPicker, Toast) after.

## Scope summary

- **Total HeroUI components**: ~81 (single `@heroui/react` package).
- **First-pass target (~30 atoms + key molecules)**: deliverable by tomorrow.
- **Long-tail (~50)**: scaffolded in later batches, same pattern.

## Foundational setup (one-time, before any component ports)

### 1. Add dependencies
Add to `package.json` `dependencies` (not devDeps — these ship to consumers as part of the library):
```json
"react-aria-components": "^1.17.0",
"@react-aria/utils": "^3.34.0"
```
`react-aria` and `react-stately` are pulled transitively. `tailwind-variants` and `tailwind-merge` are **deliberately not added** — we don't use Tailwind here.

### 2. Add a tiny CSS-module render-prop helper
HeroUI uses `composeTwRenderProps(className, twString)` because `react-aria-components` accepts `className` as either a string or `(renderProps) => string`. We need an equivalent for our CSS-module world.

Create `src/utils/composeRenderPropsClassName.ts`:
```ts
import type { ClassNameRenderProps } from 'react-aria-components';

export function composeRenderPropsClassName<P>(
  userClassName: string | ((values: P) => string) | undefined,
  ourClassName: string,
): string | ((values: P) => string) {
  if (typeof userClassName === 'function') {
    return (values) => [ourClassName, userClassName(values)].filter(Boolean).join(' ');
  }
  return [ourClassName, userClassName].filter(Boolean).join(' ');
}
```
Used by every component that wraps a react-aria-components primitive. Tiny and reusable — no class-name lib needed.

### 3. Theme parity check
HeroUI ships ~80 oklch CSS variables (`--color-accent`, `--background`, `--surface`, etc.). Our project already has parallel semantic tokens (`--accent-default`, `--background-default`, `--surface-default`, etc.). Maintain a mental mapping table; do not import any HeroUI CSS.

Mapping (used implicitly when writing CSS modules — not committed as a doc):
| HeroUI variable          | Ours                                              |
| ------------------------ | ------------------------------------------------- |
| `--color-accent`         | `--accent-default`                                |
| `--color-accent-hover`   | `--accent-hover`                                  |
| `--color-accent-fg`      | `--accent-foreground`                             |
| `--color-default-*`      | `--default-*`                                     |
| `--color-success-*` etc. | `--success-*`, `--warning-*`, `--danger-*`        |
| `--background`           | `--background-default`                            |
| `--surface`              | `--surface-default`                               |
| `--foreground`           | `--foreground-default`                            |
| `--ring-*`               | `--focus-ring-color`, `--ring-focus-width`        |
| `--radius`               | `--radius-md` (closest)                           |
| `--field-radius`         | `--field-radius`                                  |
| spacing scale            | `--space-*` (already 1:1)                         |

When no semantic token fits, **propose a new one** in `theme-light.css` + `theme-dark.css` — never reach into `--palette-*`. Collect these proposals in a running list at the bottom of the PR description so the user can decide whether to formalize them in Figma.

### 4. Pre-flight verification
Before starting Batch 1: `pnpm install`, `pnpm tokens:sync`, `pnpm dev` — confirm Storybook boots, no errors. This validates that nothing in the empty-component state is masking a setup issue.

## Per-component template

For every component, scaffold exactly these five files (mirroring `Button`'s intended layout per `CLAUDE.md`):

```
src/components/<tier>/<ComponentName>/
├── ComponentName.tsx
├── ComponentName.module.css
├── ComponentName.stories.tsx
├── ComponentName.test.tsx
└── index.ts
```

### `ComponentName.tsx`
- Functional component, `React.forwardRef` only when the component renders a single DOM node and the ref is useful.
- For **react-aria-components wrappers**: import the RAC primitive (`import { Button as AriaButton, type ButtonProps as AriaButtonProps } from 'react-aria-components'`), extend its props with the design-system variants (`variant`, `size`, `color`, etc.), pass `className={composeRenderPropsClassName(className, classes)}`, and forward all other props.
- For **compound components** (`Card`, `Select`, `Modal`, …): define each subcomponent (`CardRoot`, `CardHeader`, …) and then `export const Card = Object.assign(CardRoot, { Header: CardHeader, Title: CardTitle, … });` — same pattern HeroUI uses. Also export each subcomponent **named** (e.g. `export { CardHeader }`) so consumers who prefer named imports aren't blocked.
- Variant → class mapping handled inline with `data-*` attributes on the rendered element (CSS handles the styling), e.g. `<button data-variant={variant} data-size={size} className={classes.root}>`. **No `tailwind-variants`-style helpers in JS.**
- Export the `Props` type alongside the component.
- Set `displayName` on every subcomponent.

### `ComponentName.module.css`
- Use semantic tokens only (`var(--accent-default)`, `var(--space-3)`, `var(--radius-md)`, etc.).
- Variants via attribute selectors on the root: `.root[data-variant="solid"] { … }`, `.root[data-size="sm"] { … }`.
- Disabled / focus / hover / pressed states via `[data-disabled]`, `[data-focus-visible]`, `[data-hovered]`, `[data-pressed]` — react-aria-components sets these automatically on render props.
- Typography via `composes: text-styles-<name> from global;`.
- Never `var(--palette-*)` outside `src/tokens/raw/theme-*.css` (stylelint enforces).

### `ComponentName.stories.tsx`
- CSF3 with `@storybook/react-vite`.
- `title: '<Tier>/<ComponentName>'` (e.g. `'Atoms/Button'`).
- `tags: ['autodocs']`.
- `argTypes` for every variant prop with `control: 'select'` + matching `options`.
- Stories: `Default`, plus one per variant axis (`Variants`, `Sizes`, `Disabled`, `WithIcon` where relevant). Compound components get a `Composition` story showing real-world usage.

### `ComponentName.test.tsx` (smoke only)
```ts
import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { ComponentName } from './ComponentName';

describe('ComponentName', () => {
  it('renders without crashing', () => {
    const { container } = render(<ComponentName />);
    expect(container.firstChild).toBeInTheDocument();
  });
});
```
For form controls that require a `Label` or `name` to render, pass minimal props. For compound components, render the root + a sensible default child.

### `index.ts`
```ts
export { ComponentName } from './ComponentName';
export type { ComponentNameProps } from './ComponentName';
// Plus subcomponent exports for compound components.
```

### Public export
Add to `src/index.ts`:
```ts
export * from './components/<tier>/<ComponentName>';
```

## Batch plan

Components are batched by complexity / dependency order. Each batch is **independently shippable** — Storybook will boot and tests will pass after each one. Aim to finish Batch 1+2+3 by tomorrow; Batch 4 and 5 land after.

### Batch 1 — Simple atoms (no react-aria needed, no inter-component coupling). ~10 components.
Targeted as the first build because they're the visual primitives every other component leans on.
- `Spinner` — SVG, animated, `size`, `color` variants.
- `Separator` — horizontal/vertical, `orientation` attr.
- `Skeleton` — pulsing block, `isLoaded`.
- `Kbd` — single-key display.
- `Tag` — small label (note: distinct from `Chip`).
- `Badge` — count/dot, positioned via slot.
- `Text` — typography primitive (`size`, `weight`, `color`) using `composes:`.
- `Description` / `Header` — semantic text primitives.
- `Link` — wraps `<a>` (RAC `Link` if href is dynamic).
- `Avatar` — image + fallback initials. HeroUI uses `@radix-ui/react-avatar`; we'll re-implement in ~30 lines instead of taking the dep.

### Batch 2 — react-aria-components atoms. ~8 components.
First time `react-aria-components` is exercised — establish the wrapping pattern here.
- `Button` (RAC `Button`) — `variant` (solid/flat/bordered/light/ghost), `size`, `color`, `isIconOnly`, `fullWidth`, `isLoading`.
- `Chip` — already half-scaffolded (folder exists). Static label; clickable variant is a future concern.
- `Checkbox` (RAC `Checkbox`) — controlled/uncontrolled, `isIndeterminate`.
- `Radio` + `RadioGroup` (RAC `Radio`, `RadioGroup`).
- `Switch` (RAC `Switch`).
- `ToggleButton` (RAC `ToggleButton`).
- `Label` (RAC `Label`).
- `Surface` — generic themed container; light wrapper, no RAC.

### Batch 3 — Form inputs + compound molecules with context. ~10 components.
HeroUI's TextFieldContext / ComboBoxContext pattern lives here. Replicate it with React Context.
- `TextField` (RAC `TextField`) — provides context to `Input`, `Label`, `FieldError`, `Description`.
- `Input` (RAC `Input`) — consumes `TextFieldContext` for `variant`/`size` cascade.
- `Textarea` (RAC `TextArea`).
- `SearchField` (RAC `SearchField`).
- `NumberField` (RAC `NumberField`).
- `Card` + `Card.Header` / `Card.Title` / `Card.Description` / `Card.Content` / `Card.Footer` — flex container family.
- `Breadcrumbs` + `Breadcrumbs.Item` (RAC `Breadcrumbs`).
- `ButtonGroup` + `ToggleButtonGroup` — provide variant/size context to children.
- `Tooltip` (RAC `Tooltip` + `TooltipTrigger`).
- `Progress` + `ProgressCircle` (RAC `ProgressBar`).
- `Slider` (RAC `Slider`).
- `Tabs` + `Tabs.List` + `Tabs.Panel` (RAC `Tabs`).
- `Alert` (custom).

### Batch 4 — Overlays. ~6 components.
- `Modal` + `Modal.Header` / `Modal.Body` / `Modal.Footer` (RAC `Modal`, `Dialog`).
- `Drawer` (RAC `Modal` with placement).
- `AlertDialog` (RAC `Dialog` with role="alertdialog").
- `Popover` + `Popover.Arrow` / `Popover.Content` (RAC `Popover`).
- `Disclosure` + `DisclosureGroup` + `Accordion` (RAC `Disclosure`).
- `Toolbar` (RAC `Toolbar`).

### Batch 5 — Long tail (post-tomorrow). ~20+ components.
Scaffold with a basic shell and a `TODO: full implementation pending` story note.
- `Select` + sub-parts (RAC `Select`).
- `ComboBox` / `Autocomplete` (RAC `ComboBox`).
- `Dropdown` / `Menu` + sub-parts (RAC `Menu`).
- `ListBox` + sub-parts (RAC `ListBox`).
- `Pagination` (RAC `Pagination`).
- `TagGroup` (RAC `TagGroup`).
- `Toast` — needs queue/provider (RAC `ToastQueue`).
- `Form` (RAC `Form`).
- `EmptyState`, `ErrorMessage`, `FieldError`, `Fieldset`, `Meter`, `InputGroup`, `InputOTP`, `ScrollShadow`, `CloseButton`.

### Batch 6 — Date & Color (deferred). Calendar, DatePicker, DateRangePicker, RangeCalendar, CalendarYearPicker, DateField, TimeField, DateInputGroup, ColorPicker, ColorArea, ColorSlider, ColorSwatchPicker, ColorSwatch, ColorField, ColorInputGroup, Table.

These wrap large react-aria-components surfaces and aren't critical for tomorrow's workshop.

## Component placement tier map

`atoms/`: Spinner, Separator, Skeleton, Kbd, Tag, Badge, Text, Description, Header, Link, Avatar, Button, Chip, Checkbox, Radio, Switch, ToggleButton, Label, Surface, CloseButton, Meter, ColorSwatch.

`molecules/`: TextField, Input, Textarea, SearchField, NumberField, Card (+subparts), Breadcrumbs, ButtonGroup, ToggleButtonGroup, Tooltip, Progress, ProgressCircle, Slider, Tabs, Alert, RadioGroup, CheckboxGroup, SwitchGroup, InputGroup, InputOTP, Fieldset, FieldError, ErrorMessage, EmptyState, ScrollShadow, TagGroup, Pagination, Toolbar, Disclosure, DisclosureGroup, Accordion, DateField, TimeField, ColorField.

`organisms/`: Modal, Drawer, AlertDialog, Popover, Select, ComboBox, Autocomplete, Dropdown, Menu, ListBox, Toast, Form, Calendar, RangeCalendar, CalendarYearPicker, DatePicker, DateRangePicker, DateInputGroup, ColorPicker, ColorArea, ColorSlider, ColorSwatchPicker, ColorInputGroup, Table.

## Critical files

- **Template reference**: `src/components/atoms/Button/` (to be created first as Batch 2's lead; the entire pattern crystallizes here).
- **Tokens**: `src/tokens/raw/theme-light.css`, `src/tokens/raw/theme-dark.css`, `src/tokens/raw/text-styles.css`, `src/tokens/raw/spacing.css`, `src/tokens/raw/radius.css`. Add new semantic tokens here when needed.
- **Public API**: `src/index.ts` — append `export * from './components/<tier>/<Name>';` per component.
- **Stylelint config** (`stylelint.config.*`) — enforces no `var(--palette-*)` outside theme files; do not disable.
- **New utility**: `src/utils/composeRenderPropsClassName.ts` (created in foundational setup).
- **Storybook preview**: `.storybook/preview.tsx` — already imports `src/styles/global.css`; no changes needed.
- **`package.json`** — add `react-aria-components` + `@react-aria/utils` to `dependencies`.

## Source of truth for each port

For each component, **read** the corresponding HeroUI source before porting:
- Component logic: `/Users/franklinperez/Downloads/Coding Projects/heroUI/node_modules/@heroui/react/dist/components/<name>/<name>.js` (built but readable — variant names, prop shapes, sub-component composition).
- Type definitions: `…/<name>/<name>.d.ts` (clearest source for the prop API).
- Variant CSS: `/Users/franklinperez/Downloads/Coding Projects/heroUI/node_modules/@heroui/styles/dist/components/<name>/<name>.css` (the actual visual definitions — sizing, padding, transitions, focus rings).
- Variant generator: `…/styles/dist/components/<name>/<name>.styles.js` (variant axes, defaults).

The build artifacts are messy but readable; treat them as a spec, not source. Translate to CSS modules + semantic tokens.

## Verification

After each batch:
1. `pnpm typecheck` — no TS errors.
2. `pnpm lint` (= ESLint + stylelint) — must pass; stylelint specifically catches `var(--palette-*)` leakage.
3. `pnpm test` — smoke tests pass.
4. `pnpm dev` — Storybook boots at :6060. Manually flip theme toolbar (light ↔ dark) on every new component story; visually confirm tokens cascade.
5. Run `pnpm vitest run src/components/<tier>/<Name>/<Name>.test.tsx` for any flagged failures.
6. Quick a11y audit: open the story, check the Storybook a11y addon panel for violations.

After all batches in scope for "tomorrow":
- Storybook sidebar shows all ported components grouped under Atoms / Molecules / Organisms.
- Theme toggle works across every story.
- `pnpm build` produces `dist/index.js` exporting every component.
- Running list of "proposed new semantic tokens" handed to the user so they can decide whether to formalize in Figma.

## Tracking & batching execution

Use TodoWrite at the start of execution with one todo per batch. Within each batch, port components one-by-one (TSX → CSS → stories → test → wire export → typecheck → next). Don't try to scaffold every file for every component up front — quality drops fast. Commit per-batch (or per ~5 components) so the user can review progressively.

## Out of scope (call out, don't silently skip)

- No new design tokens proposed proactively — only when a component genuinely needs one.
- No Tailwind migration / preservation — HeroUI's Tailwind classes are translated to CSS modules wholesale.
- No `@heroui/styles` runtime dependency — we don't ship their CSS.
- Calendar / DatePicker / Table / ColorPicker / Toast: deferred to Batch 5/6, won't be in tomorrow's deliverable.
- Interaction tests beyond smoke: deferred.
- Storybook visual regression / Chromatic setup: not in scope.
- Changeset / publish: not in scope (user runs `pnpm changeset` + `pnpm release` themselves when ready).
