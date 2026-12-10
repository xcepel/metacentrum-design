# @metacentrum/design-system

The MetaCentrum look for new apps and for redesigning existing ones: design tokens,
React components (built on IBM Carbon) and framework-free web components.

```sh
npm install git+https://github.com/xcepel/metacentrum-design.git
```

npm builds the library on install (the `prepare` script), so git must be installed, also in
Docker images (`apk add --no-cache git` on Alpine). The lockfile pins the commit;
`npm update @metacentrum/design-system` moves to the latest. Pin a version with
`#<tag or commit>`. Import it as `@metacentrum/design-system`.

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
| `color.brand` | `50`–`950`, main colour is `400` (see [Orange and contrast](#orange-and-contrast))                         |
| `color.on-brand` | Text and icons on orange fills (`#161616`)                                                              |
| `color.focus` | Keyboard focus outline                                                                                      |
| `color.status` | `error`, `warning`, `success`, `info`, taken from the [e-INFRA design system](https://design-system.e-infra.cz/docs/components/primitives/alert). Each has `main` (icons, borders), `foreground` (text and icons on the fill), `text` (text on white), `background` (`main` at 50%); `error` also `strong`, `hover`, `active` for the danger button |
| `font.family` | `default` (Arial)                                                                                           |
| `font.weight` | `regular`, `bold`                                                                                           |
| `radius`      | `button`                                                                                                    |
| `page`        | `padding-block(-wide)`, `padding-inline(-wide, -max)`, `title-size(-small)`, `header-gap`, `state-padding` |
| `table`       | `radius`, `border`, `row`, `row-hover`, `header`, `header-hover`, `header-sorted`                           |
| `card`        | `radius`, `border`, `background`, `shadow`, `padding`, `padding-wide`                                       |
| `tabs`        | `indicator`, `selected-text`                                                                                |
| `page-header` | `text`, `link`, `title-mark`, `title-mark-width`                                                            |
| `field`       | `radius`, `border`, `border-hover`, `background`, `background-disabled`                                     |
| `header`      | `background`, `accent`, `app-name`, `app-dots`, `icon`, `nav-current(-background)`, `nav-indicator`, `height`, `logo-height`, `border-width`, `sidebar-width` |
| `footer`      | `accent`, `background`, `border-width`, `logo-height`, `max-width`                                          |

The brand and status colours are also mapped onto Carbon's `--cds-*` tokens (buttons, links,
focus, notifications, invalid fields, danger buttons), see `src/tokens/build.js`.

### Orange and contrast

The brand orange `#f27930` (`brand.400`) is 2.8:1 against white, below the WCAG AA minimum
both for white text on orange and for orange text on white. It stays the main colour; text
just uses different shades:

| Use                                                            | Shade               | Contrast |
| -------------------------------------------------------------- | ------------------- | -------- |
| Fills (primary button, current item) and decoration (accent lines, title mark) | `400`, text on it `on-brand` | 6.5:1    |
| State indicators (selected tab, current nav item, checked checkbox, focused field) | `500`               | 3.5:1    |
| Text, links, outline and ghost buttons, header icons          | `700`               | 5.9:1    |

Never put white text on `400`–`600`.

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
      <Header appName="Rezervace zdrojů" navItems={[{ label: 'Můj přehled', href: '/' }]} linkAs={RouterLink} />
      {/* clears the mobile top bar; 0 on wide screens, where the sidebar offsets the page */}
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

| Component | Main props                                                                                                                                                                                                                                                                                    |
| --- |-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `Header` | `navItems` (`{ label, href, active, external, icon, children }`), `actions` (`{ label, icon, onClick, active }`), `user` (`{ firstName, lastName, avatarUrl, href }`), `onLogout`, `language` (`{ label, ariaLabel, onClick }`), `appName`, `logo`; top bar with a menu button on small screens |
| `Footer` | `info`, `copyright`, `logos` (`{ src, alt, href }`, defaults to MetaCentrum, CESNET, e-INFRA CZ)                                                                                                                                                                                              |
| `PageContainer` | `as`. Page content with responsive padding                                                                                                                                                                                                                                                    |
| `PageHeader` | `title`, `icon`, `breadcrumbs` (`{ label, href }`), `actions`, `children` (below the title), `linkAs`                                                                                                                                                                                         |
| `Card` | `title`, `actions`, `padding` (`md` \| `none`), `as`                                                                                                                                                                                                                                          |
| `Button` | `variant` (`primary` \| `secondary` \| `ghost` \| `danger`), `size`, `icon`, `loading`, `fullWidth`, `href` + `linkAs` to render a link                                                                                                                                                       |
| `Tabs` | `tabs` (`{ id, label, icon, content }`), `selected`, `onChange`                                                                                                                                                                                                                               |
| `DataTable` | `columns` (`{ key, header, render, sortable, width, align }`), `rows`, `rowKey`, `onRowClick`, `sort` + `onSortChange` (the app sorts), `search`, `toolbar`, `loading`, `error`, `emptyTitle`, `pagination`, `maxHeight`                                                                      |
| `Pagination` | `page` (1-based), `pageSize`, `totalItems`, `onChange`, `pageSizes`, `labels`                                                                                                                                                                                                                 |
| `TextInput`, `Textarea`, `NumberInput`, `Select`, `Checkbox` | `label`, `description`, `error`, `required`; `Select`: `data` (strings or `{ value, label }`), `searchable`                                                                                                                                                                                   |
| `LoadingState`, `EmptyState`, `ErrorState` | `label`; `title`, `description`; EmptyState also `icon`, `action`                                                                                                                                                                                                                             |
| `Alert` | `kind` (`error` \| `warning` \| `success` \| `info`), `title` (plain text), `description`, `onClose` (shows a close button), `role`                                                                                                                                                           |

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
  app-name="Rezervace zdrojů"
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

Fixed left sidebar from 66rem up: the page gets `padding-inline-start: var(--mc-header-sidebar-width)`
and `--mc-header-height` becomes `0`. Below 66rem it is a top bar with a menu button.

Objects go in as JSON attributes or as JS properties (`header.navItems = [...]`).

| Attribute (property) | Value |
| --- | --- |
| `nav-items` (`navItems`) | `[{ label, href, active, external, children: [...] }]` |
| `actions` (`actions`) | `[{ label, active }]` |
| `user` (`user`) | `{ firstName, lastName, avatarUrl, href }`; omit to hide the user area |
| `logout` (`logout`) | Boolean; shows the logout button |
| `language` (`language`) | `{ label, ariaLabel }` |
| `app-name` (`appName`) | Name of the app, shown next to the logo (under it in the sidebar); header's accessible name is `MetaCentrum – <app-name>`. Below the name is the dot code of its first letter, like the `m` in the MetaCentrum logo (see below). Set it, so users can tell MetaCentrum apps apart |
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
a UI library's modals cover the header. The app name is `::part(app-name)`, its dots `::part(app-dots)`.

**App name dots.** The CESNET logo (`c`) and the MetaCentrum logo (`m`) encode their first
letter in dots, as with the [CESNET ASCII dot generator](https://oskar456.github.io/asciidot.html):
the lowercase letter as 7-bit ASCII, `1` an upper dot, `0` a lower one. The header does the same
for the app name (`Rezervace` → `r` → `1110010`), with the logo's dot size and spacing,
in `--mc-header-app-dots` (brand orange). Diacritics are dropped (`Č` → `c`); a name that doesn't
start with an ASCII character gets no dots. The dots are decorative and hidden from screen readers.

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

## License

[Apache License 2.0](LICENSE), © 2026 Kateřina Čepelková.

The MetaCentrum, CESNET and e-INFRA CZ logos (`resources/logo/`, `src/assets/`) are trademarks of
their owners and are not covered by this license. They are included only to brand MetaCentrum's
own applications.
