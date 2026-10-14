# @metacentrum/design-system

Shared design tokens and React components for MetaCentrum web properties.
Components are built on IBM Carbon (`@carbon/react`). Its designed as an add on to be used for creation of new app or to easily redesign and unify already existing.

## Usage

### 1. Install

Requires React 18 or newer.

```sh
npm install @metacentrum/design-system
```

### 2. Load the styles

`foundation.css` contains the Carbon reset and the tokens. Put it in a low-priority
cascade layer so your app's own styles win:

```css
@layer carbon, base, components, utilities;
@import "@metacentrum/design-system/foundation.css" layer(carbon);
```

Component styles are imported automatically when you import from the package.

### 3. Use components

```tsx
import { Header, PageContainer, PageHeader, Button, Footer } from '@metacentrum/design-system';

export function App() {
  return (
    <>
      <Header navItems={[{ label: 'Můj přehled', href: '/' }]} />
      {/* the header is fixed, so offset the content by --mc-header-height */}
      <main style={{ paddingTop: 'var(--mc-header-height)' }}>
        <PageContainer>
          <PageHeader title="Stav zdrojů" />
          <Button variant="primary">Uložit</Button>
        </PageContainer>
      </main>
      <Footer info="MetaCentrum" copyright="© 2026 CESNET" />
    </>
  );
}
```

### Tokens only

If you only need the tokens (no React components):

| Import                                           | What you get                                 |
| ------------------------------------------------ | -------------------------------------------- |
| `@metacentrum/design-system/tokens.css`          | CSS variables (`--mc-*`)                     |
| `@metacentrum/design-system/tailwind-theme.css`  | Tailwind v4 `@theme` (needs `tokens.css`)    |
| `@metacentrum/design-system/mantine-theme`       | `mantineTheme` for Mantine `createTheme()`   |

```css
/* Tailwind v4 */
@import "tailwindcss";
@import "@metacentrum/design-system/tokens.css";
@import "@metacentrum/design-system/tailwind-theme.css";
```

```ts
// Mantine
import { createTheme } from '@mantine/core';
import { mantineTheme } from '@metacentrum/design-system/mantine-theme';

const theme = createTheme({ ...mantineTheme });
```

## Components

| Component                                                  | Description                                              |
| ---------------------------------------------------------- | -------------------------------------------------------- |
| `Header`                                                   | Fixed top bar with logo, navigation, actions, user menu, language switch; mobile menu included |
| `Footer`                                                   | Page footer with info text, partner logos and copyright  |
| `PageContainer`                                            | Page content wrapper with responsive padding             |
| `PageHeader`                                               | Page title with breadcrumbs                              |
| `Card`                                                     | Content box with optional title and actions              |
| `Button`                                                   | `primary`, `secondary`, `ghost`, `danger`; can render as a link |
| `Tabs`                                                     | Tab bar                                                  |
| `DataTable`                                                | Table with sortable columns                              |
| `Pagination`                                               | Page and page-size switcher                              |
| `TextInput`, `Textarea`, `NumberInput`, `Select`, `Checkbox` | Form fields                                            |
| `LoadingState`, `EmptyState`, `ErrorState`                 | Placeholders for loading, empty and error content        |

## Tokens

Source: `src/tokens/tokens.json`. Every token is available as a CSS variable
with the `mc` prefix, e.g. `color.brand.400` → `--mc-color-brand-400`.

| Group          | Tokens                                                                                     |
| -------------- | ------------------------------------------------------------------------------------------ |
| `color.base`   | `orange`, `grey`, `light-grey`, `white`, `black` (brand manual colours)                    |
| `color.brand`  | `50`–`950`, main colour is `400`                                                           |
| `color.focus`  | Keyboard focus outline                                                                     |
| `font.family`  | `default` (Arial)                                                                          |
| `font.weight`  | `regular`, `bold`                                                                          |
| `radius`       | `button`                                                                                   |
| `page`         | `padding-block(-wide)`, `padding-inline(-wide, -max)`, `title-size(-small)`, `header-gap`, `state-padding` |
| `table`        | `radius`, `border`, `row`, `row-hover`, `header`, `header-hover`, `header-sorted`          |
| `card`         | `radius`, `border`, `background`, `shadow`, `padding`, `padding-wide`                      |
| `field`        | `radius`, `border`, `border-hover`, `background`, `background-disabled`                    |
| `header`       | `height`, `logo-height`, `border-width`, `nav-item-max-width`                              |
| `footer`       | `border-width`, `logo-height`, `max-width`                                                 |

The brand colour is also mapped onto Carbon's `--cds-*` tokens (buttons, links,
focus, interactive), see `src/tokens/build.js`.

## Development

| Command                | What it does                                    |
| ---------------------- | ----------------------------------------------- |
| `npm run build:tokens` | Generate files in `src/tokens/generated/`       |
| `npm run build`        | Tokens + Carbon CSS + library build into `dist/` |
| `npm run dev`          | Same, in watch mode                             |
| `npm run playground`   | Start the Vite playground (`playground/`)       |
| `npm run typecheck`    | Type-check without emitting                     |
