# Templates

Full page compositions built from atoms, molecules and organisms: `DemoBookingPage`, etc.
Templates add layout and page-level state — they introduce no new visual primitives, and
any styling they need beyond composition should be a candidate for promotion into a
lower-level component.

Same file layout as atoms:

```
templates/DemoBookingPage/
├── DemoBookingPage.tsx              # component
├── DemoBookingPage.module.css       # styles (CSS Modules) — consume var(--…) tokens only
├── DemoBookingPage.stories.tsx      # Storybook story, titled `Templates/…`
├── DemoBookingPage.test.tsx         # Vitest + @testing-library/react
└── index.ts                         # re-export
```

Then add to the library's public API in `src/index.ts`:

```ts
export * from './components/templates/DemoBookingPage';
```

Prefer container queries over viewport media queries for responsive behaviour, so a
template reflows correctly inside the Storybook docs canvas and any constrained parent.
