// Copyright 2026 Kateřina Čepelková
// SPDX-License-Identifier: Apache-2.0

export const footerStyles = /* css */ `
/* Carbon's <body> styles, so the page's don't leak in */
:host {
  display: block;
  font-family: var(--mc-font-family-default, Arial, Helvetica, sans-serif);
  font-weight: var(--mc-font-weight-regular, 400);
  line-height: 1;
  text-align: initial;
}

:host([hidden]),
[hidden] {
  display: none !important;
}

footer {
  border-block-start: var(--mc-footer-border-width) solid var(--mc-footer-accent);
  background: var(--mc-footer-background, var(--cds-background, #ffffff));
  color: var(--cds-text-primary, #161616);
}

.inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
  max-inline-size: var(--mc-footer-max-width);
  margin-inline: auto;
  padding: 2rem 1.5rem;
  text-align: center;
}

.info {
  margin: 0;
  color: var(--cds-text-secondary, #525252);
  font-size: 0.875rem;
}

.logos {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 1.5rem 4rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.logos a:focus-visible {
  outline: 2px solid var(--cds-focus, var(--mc-color-brand-400));
  outline-offset: 2px;
}

.logo {
  display: block;
  block-size: var(--mc-footer-logo-height);
  inline-size: auto;
}

.copyright {
  margin: 0;
  color: var(--cds-text-secondary, #525252);
  font-size: 0.75rem;
  /* Carbon's <p> style */
  line-height: var(--cds-body-02-line-height, 1.5);
  letter-spacing: var(--cds-body-02-letter-spacing, 0);
}
`;
