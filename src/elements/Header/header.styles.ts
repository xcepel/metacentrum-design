export const headerStyles = /* css */ `
/* Carbon's <body> styles, so the page's don't leak in */
:host {
  display: contents;
  color: var(--cds-text-primary, #161616);
  font-family: var(--mc-font-family-default, Arial, Helvetica, sans-serif);
  font-size: 1rem;
  font-weight: var(--mc-font-weight-regular, 400);
  letter-spacing: normal;
  line-height: 1;
  text-align: initial;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}

/* Carbon UI Shell header restyled */
.mc-header.cds--header {
  block-size: var(--mc-header-height);
  border-block-end: var(--mc-header-border-width) solid var(--mc-color-brand-400);
}

/* ---------- Logo ---------- */
.mc-header a.cds--header__name {
  padding-inline: 1.5rem 2rem;
}

.mc-header__logo {
  display: block;
  block-size: var(--mc-header-logo-height);
  inline-size: auto;
}

/* ---------- Navigation (top level only, not dropdown items) ---------- */
.mc-header .cds--header__nav::before {
  display: none;
}

.mc-header .cds--header__menu-bar > li > a.cds--header__menu-item {
  gap: 0.375rem;
  /* Sized to the label; wraps only past the max, or when space runs out */
  max-inline-size: var(--mc-header-nav-item-max-width);
  padding-inline: 0.875rem;
  /* When a label does wrap, split it into two even lines */
  text-wrap: balance;
  color: var(--cds-text-primary, #161616);
  font-size: 0.8125rem;
  font-weight: 500;
  letter-spacing: 0.02em;
  line-height: 1.25;
  text-transform: uppercase;
}

.mc-header .cds--header__menu-bar > li > a.cds--header__menu-item[aria-current='page'],
.mc-header .cds--header__menu-bar > li > a.cds--header__menu-item--current {
  color: var(--mc-color-brand-400);
}

.mc-header .cds--header__menu-bar > li > a.cds--header__menu-item[aria-current='page']::after,
.mc-header .cds--header__menu-bar > li > a.cds--header__menu-item--current::after {
  display: none;
}

.mc-header .cds--header__menu-item--current .cds--header__menu-arrow {
  fill: var(--mc-color-brand-400);
}

.mc-header__external-icon {
  display: inline-block;
  margin-inline-start: 0.375rem;
  vertical-align: -0.0625rem;
  inline-size: 0.75rem;
  block-size: 0.75rem;
  fill: currentColor;
}

.mc-header .cds--header__menu-bar > li > a.cds--header__menu-item:has(.mc-header__nav-icon) {
  padding-inline-start: 2.5rem;
}

.mc-header .cds--header__submenu .cds--header__menu a.cds--header__menu-item:has(.mc-header__nav-icon) {
  padding-inline-start: 2.625rem;
}

.mc-header .cds--header__menu-title[aria-expanded='true'] + .cds--header__menu:has(.mc-header__nav-icon) {
  inline-size: 14.5rem;
}

.mc-header .cds--header__submenu .cds--header__menu .cds--text-truncate--end {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.mc-header__nav-icon {
  position: absolute;
  inset-inline-start: 0.875rem;
  inset-block-start: 50%;
  transform: translateY(-50%);
  display: inline-flex;
  fill: currentColor;
}

.mc-header .cds--header__submenu .cds--header__menu a.cds--header__menu-item .mc-header__nav-icon {
  inset-inline-start: 1rem;
}

.mc-header__nav-icon svg {
  inline-size: 1.125rem;
  block-size: 1.125rem;
}

/* ---------- Right-hand area: user, logout, language ---------- */
.mc-header .cds--header__global {
  align-items: stretch;
}

.mc-header__section {
  display: flex;
  border-inline-start: 2px solid var(--mc-color-brand-400);
}

.mc-header__user {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding-inline: 1rem 0.5rem;
  color: inherit;
  text-decoration: none;
}

.mc-header__avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  flex-shrink: 0;
  inline-size: 2.5rem;
  block-size: 2.5rem;
  color: var(--mc-color-brand-400);
}

.mc-header__avatar svg {
  inline-size: 2rem;
  block-size: 2rem;
  fill: currentColor;
}

.mc-header__avatar img {
  inline-size: 100%;
  block-size: 100%;
  border-radius: 50%;
  object-fit: cover;
}

.mc-header__user-name {
  color: var(--mc-color-brand-400);
  font-size: 0.8125rem;
  line-height: 1.3;
}

.mc-header .cds--header__global .cds--popover-container,
.mc-header .cds--header__global .cds--tooltip-trigger__wrapper {
  display: flex;
  block-size: 100%;
}

.mc-header .cds--header__global .cds--header__action {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  block-size: 100%;
  inline-size: 4rem;
  border-radius: 0;
  color: var(--mc-color-brand-400);
}

.mc-header .cds--header__global .cds--header__action svg {
  fill: var(--mc-color-brand-400);
}

.mc-header .cds--header__global .cds--header__action--active {
  background: var(--mc-color-brand-50);
}

/* Slotted icons inherit these (see slottedStyles) */
.mc-header .cds--header__global .cds--header__action {
  fill: var(--mc-color-brand-400);
}

.cds--btn.cds--btn--icon-only.cds--header__action:hover,
.cds--btn.cds--btn--icon-only.cds--header__action:active,
.cds--btn.cds--btn--icon-only.cds--header__action--active {
  fill: var(--cds-icon-primary, #161616);
}

.mc-header__panel-action {
  fill: currentColor;
}

.mc-header .cds--header__global .mc-header__language {
  font-size: 1rem;
  font-weight: 500;
}

/* ---------- Small screens: hamburger + dropdown panel ---------- */
@media (max-width: 65.98rem) {
  .mc-header .cds--header__global .mc-header__section {
    display: none;
  }
}

.mc-header .mc-header__menu-toggle {
  block-size: 100%;
  inline-size: 4rem;
  border-radius: 0;
}

.mc-header .mc-header__menu-toggle svg {
  inline-size: 1.5rem;
  block-size: 1.5rem;
  fill: var(--mc-color-brand-400);
}

.mc-header__panel {
  position: absolute;
  inset-block-start: calc(100% + var(--mc-header-border-width));
  inset-inline: 0;
  overflow-y: auto;
  max-block-size: calc(100dvh - var(--mc-header-height));
  border-block-end: var(--mc-header-border-width) solid var(--mc-color-brand-400);
  background: var(--cds-background, #ffffff);
  box-shadow: 0 4px 8px 0 rgb(0 0 0 / 0.2);
}

@media (min-width: 66rem) {
  .mc-header__panel {
    display: none;
  }
}

.mc-header__panel-list,
.mc-header__panel-sublist {
  margin: 0;
  padding: 0;
  list-style: none;
}

.mc-header__panel-link {
  display: flex;
  align-items: center;
  inline-size: 100%;
  padding: 1rem 1.5rem;
  border: 0;
  border-inline-start: 3px solid transparent;
  background: none;
  color: var(--cds-text-primary, #161616);
  cursor: pointer;
  font: inherit;
  font-size: 0.875rem;
  font-weight: 500;
  letter-spacing: 0.02em;
  text-align: start;
  text-decoration: none;
  text-transform: uppercase;
}

.mc-header__panel .mc-header__nav-icon {
  position: static;
  flex-shrink: 0;
  margin-inline-end: 0.75rem;
  transform: none;
}

.mc-header__panel-link:hover {
  background: var(--cds-background-hover, rgb(141 141 141 / 0.12));
}

.mc-header__panel-link:focus-visible,
.mc-header__panel-action:focus-visible {
  outline: 2px solid var(--cds-focus, var(--mc-color-brand-400));
  outline-offset: -2px;
}

.mc-header__panel-link[aria-current='page'],
.mc-header__panel-group[data-current] {
  border-inline-start-color: var(--mc-color-brand-400);
  color: var(--mc-color-brand-400);
}

.mc-header__panel-chevron {
  margin-inline-start: auto;
  inline-size: 1rem;
  block-size: 1rem;
  fill: currentColor;
  transition: transform 110ms;
}

.mc-header__panel-group[aria-expanded='true'] .mc-header__panel-chevron {
  transform: rotate(180deg);
}

.mc-header__panel-sublist .mc-header__panel-link {
  padding-inline-start: 2.5rem;
  font-weight: 400;
  letter-spacing: 0;
  text-transform: none;
}

.mc-header__panel-footer {
  display: flex;
  flex-direction: column;
  padding-block: 0.5rem;
  border-block-start: 2px solid var(--mc-color-brand-400);
}

.mc-header__panel-footer .mc-header__user {
  padding: 0.75rem 1.5rem;
}

.mc-header__panel-action {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.75rem 1.5rem;
  border: 0;
  background: none;
  color: var(--mc-color-brand-400);
  cursor: pointer;
  font: inherit;
  font-size: 0.875rem;
  text-align: start;
}

.mc-header__panel-action:hover,
.mc-header__panel-action[aria-pressed='true'] {
  background: var(--mc-color-brand-50);
}

.mc-header__panel-action svg {
  flex-shrink: 0;
  inline-size: 1.5rem;
  block-size: 1.5rem;
  fill: currentColor;
}

.mc-header__panel-language {
  inline-size: 1.5rem;
  font-size: 1rem;
  font-weight: 500;
  text-align: center;
}
`;

/* Added to the page: shadow CSS can't reach inside slotted nodes */
export const slottedStyles = /* css */ `
mc-header .mc-header__logo {
  display: block;
  block-size: var(--mc-header-logo-height);
  inline-size: auto;
}

mc-header > svg[slot^='nav-icon-'],
mc-header > [slot^='nav-icon-'] svg {
  inline-size: 1.125rem;
  block-size: 1.125rem;
}

mc-header > svg[slot^='action-icon-'],
mc-header > [slot^='action-icon-'] svg {
  fill: inherit;
}

/* In the mobile menu */
mc-header[menu-open] > svg[slot^='action-icon-'],
mc-header[menu-open] > [slot^='action-icon-'] svg {
  flex-shrink: 0;
  inline-size: 1.5rem;
  block-size: 1.5rem;
}
`;
