# @metacentrum/design-system

The MetaCentrum look for new apps and for redesigning existing ones: design tokens,
React components (built on IBM Carbon) and framework-free web components.

```sh
npm install @metacentrum/design-system
```

| Your project                                  | Use                                             |
| --------------------------------------------- | ----------------------------------------------- |
| React 18+ app                                 | [React components](#react-components)           |
| Anything else (PHP, static HTML, Vue, …)      | [Web components](#web-components) for header and footer, [tokens](#tokens) for the rest |
| Own components or a UI library (Mantine, Tailwind) | [Tokens](#tokens)                          |

## Tokens

Colours, font, sizes and radii as CSS variables with the `mc` prefix,
e.g. `color.brand.400` → `--mc-color-brand-400`. Source: `src/tokens/tokens.json`.

| Import                                          | What you get                               |
| ----------------------------------------------- | ------------------------------------------ |
| `@metacentrum/design-system/tokens.css`         | CSS variables (`--mc-*`)                   |
| `@metacentrum/design-system/tailwind-theme.css` | Tailwind v4 `@theme` (needs `tokens.css`)  |
| `@metacentrum/design-system/mantine-theme`      | `mantineTheme` for Mantine `createTheme()` |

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

| Group         | Tokens                                                                                                      |
| ------------- | ----------------------------------------------------------------------------------------------------------- |
| `color.base`  | `orange`, `grey`, `light-grey`, `white`, `black` (brand manual colours)                                     |
| `color.brand` | `50`–`950`, main colour is `400`                                                                            |
| `color.focus` | Keyboard focus outline                                                                                      |
| `font.family` | `default` (Arial)                                                                                           |
| `font.weight` | `regular`, `bold`                                                                                           |
| `radius`      | `button`                                                                                                    |
| `page`        | `padding-block(-wide)`, `padding-inline(-wide, -max)`, `title-size(-small)`, `header-gap`, `state-padding` |
| `table`       | `radius`, `border`, `row`, `row-hover`, `header`, `header-hover`, `header-sorted`                           |
| `card`        | `radius`, `border`, `background`, `shadow`, `padding`, `padding-wide`                                       |
| `field`       | `radius`, `border`, `border-hover`, `background`, `background-disabled`                                     |
| `header`      | `height`, `logo-height`, `border-width`, `nav-item-max-width`                                               |
| `footer`      | `border-width`, `logo-height`, `max-width`                                                                  |

The brand colour is also mapped onto Carbon's `--cds-*` tokens (buttons, links,
focus), see `src/tokens/build.js`.

## React components

Requires React 18 or newer. Load `foundation.css` (Carbon reset + tokens) in a
low-priority cascade layer so your app's styles win, then `styles.css` (components).

```css
@layer carbon, base, components, utilities;
@import "@metacentrum/design-system/foundation.css" layer(carbon);
@import "@metacentrum/design-system/styles.css";
```

```tsx
import { Header, PageContainer, PageHeader, Button, Footer } from '@metacentrum/design-system';

export function App() {
  return (
    <>
      <Header navItems={[{ label: 'Můj přehled', href: '/' }]} linkAs={RouterLink} />
      {/* the header is fixed */}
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

**Routing:** components with links take `linkAs`, your router's link component
receiving `href`. For React Router:
`forwardRef(({ href, ...rest }, ref) => <Link ref={ref} to={href} {...rest} />)`.

| Component | Main props |
| --- | --- |
| `Header` | `navItems` (`{ label, href, active, external, icon, children }`), `actions` (`{ label, icon, onClick, active }`), `user` (`{ firstName, lastName, avatarUrl, href }`), `onLogout`, `language` (`{ label, ariaLabel, onClick }`), `title`, `logo`, `homeHref`, `linkAs`. Fixed top bar; menu button on small screens |
| `Footer` | `info`, `copyright`, `logos` (`{ src, alt, href }`, defaults to MetaCentrum, CESNET, e-INFRA CZ) |
| `PageContainer` | `as`. Page content with responsive padding |
| `PageHeader` | `title`, `icon`, `breadcrumbs` (`{ label, href }`), `actions`, `children` (below the title), `linkAs` |
| `Card` | `title`, `actions`, `padding` (`md` \| `none`), `as` |
| `Button` | `variant` (`primary` \| `secondary` \| `ghost` \| `danger`), `size`, `icon`, `loading`, `fullWidth`, `href` + `linkAs` to render a link |
| `Tabs` | `tabs` (`{ id, label, icon, content }`), `selected`, `onChange` |
| `DataTable` | `columns` (`{ key, header, render, sortable, width, align }`), `rows`, `rowKey`, `onRowClick`, `sort` + `onSortChange` (the app sorts), `search`, `toolbar`, `loading`, `error`, `emptyTitle`, `pagination`, `maxHeight` |
| `Pagination` | `page` (1-based), `pageSize`, `totalItems`, `onChange`, `pageSizes`, `labels` |
| `TextInput`, `Textarea`, `NumberInput`, `Select`, `Checkbox` | `label`, `description`, `error`, `required`; `Select`: `data` (strings or `{ value, label }`), `searchable` |
| `LoadingState`, `EmptyState`, `ErrorState` | `label`; `title`, `description`, `icon`, `action` |

## Web components

`<mc-header>` and `<mc-footer>` work on any page, without React. They render in
shadow DOM, so the page's own CSS can't break them. (The React `Header` and `Footer`
are wrappers around them.)

**Setup without a bundler** (PHP, static HTML): copy `dist/mc-elements.js`
(self-contained, ~34 KB gzipped) and `dist/tokens/variables.css` to your site.

```html
<link rel="stylesheet" href="/vendor/mc/variables.css" />
<script type="module" src="/vendor/mc/mc-elements.js"></script>
```

**With a bundler:** `import '@metacentrum/design-system/elements';` and the tokens CSS.

```php
<mc-header
  nav-items='<?= htmlspecialchars(json_encode($nav), ENT_QUOTES) ?>'
  user='{"firstName": "Jana", "lastName": "Nováková"}'
  logout
  language='{"label": "EN", "ariaLabel": "Switch language"}'
>
  <svg slot="nav-icon-0" …></svg>
</mc-header>

<mc-footer info="MetaCentrum" copyright="© <?= date('Y') ?> CESNET"></mc-footer>

<script>
  const header = document.querySelector('mc-header');
  header.addEventListener('mc-logout', () => location.href = '/logout');
</script>
```

### `<mc-header>`

Objects go in as JSON attributes or as JS properties (`header.navItems = [...]`).

| Attribute (property) | Value |
| --- | --- |
| `nav-items` (`navItems`) | `[{ label, href, active, external, children: [...] }]` |
| `actions` (`actions`) | `[{ label, active }]` |
| `user` (`user`) | `{ firstName, lastName, avatarUrl, href }`; omit to hide the user area |
| `logout` (`logout`) | Boolean; shows the logout button |
| `language` (`language`) | `{ label, ariaLabel }` |
| `app-title` (`appTitle`) | Accessible name; default `MetaCentrum` |
| `home-href` (`homeHref`) | Logo link; default `/` |
| `logout-label`, `open-menu-label`, `close-menu-label` | Texts (Czech by default) |

| Slot | Content |
| --- | --- |
| `logo` | Replaces the MetaCentrum logo |
| `nav-icon-<i>`, `nav-icon-<i>-<j>` | Icon of nav item `i`, or of its dropdown item `j` |
| `action-icon-<i>` | Icon of action `i` |

| Event | Fires when |
| --- | --- |
| `mc-action` | An action is clicked; `detail.index` |
| `mc-logout` | Logout is clicked |
| `mc-language` | The language switch is clicked |
| `mc-navigate` | An internal link is clicked; `detail.href`. Call `preventDefault()` to route client-side |

Restyle from outside with `mc-header::part(header)`, e.g. a lower `z-index` so
a UI library's modals cover the header.

### `<mc-footer>`

| Attribute / slot | Value |
| --- | --- |
| `info` | First row, e.g. the app's description. For markup, use `slot="info"` |
| `copyright` | e.g. `© 2026 CESNET`. For markup, use `slot="copyright"` |
| `logos` (property only) | `[{ src, alt, href }]`; defaults to MetaCentrum, CESNET, e-INFRA CZ; `[]` hides them |

## Development

| Command                | What it does                                     |
| ---------------------- | ------------------------------------------------ |
| `npm run build:tokens` | Generate files in `src/tokens/generated/`        |
| `npm run build`        | Tokens + Carbon CSS + library build into `dist/` |
| `npm run dev`          | Same, in watch mode                              |
| `npm run typecheck`    | Type-check without emitting                      |
