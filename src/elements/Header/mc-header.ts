import { html, LitElement, nothing, unsafeCSS, type PropertyValues, type TemplateResult } from 'lit';
import carbonStyles from '../../styles/generated/carbon-header.styles';
import logoUrl from '../../assets/metacentrum-logo.svg';
import { headerStyles, slottedStyles } from './header.styles';
import { chevronDownIcon, closeIcon, launchIcon, logoutIcon, menuIcon, userIcon } from './icons';
import { shrinkWrapNav } from './shrink-wrap-nav';

export interface McHeaderNavItem {
  label: string;
  href?: string;
  active?: boolean;
  /** Opens in a new tab and shows an external-link icon. */
  external?: boolean;
  /** Turns the item into a dropdown. */
  children?: McHeaderNavItem[];
}

export interface McHeaderUser {
  firstName: string;
  lastName: string;
  avatarUrl?: string;
  /** Makes the name a link, e.g. to a profile (opens in a new tab). */
  href?: string;
}

export interface McHeaderLanguage {
  label: string;
  /** Accessible name */
  ariaLabel?: string;
}

export interface McHeaderAction {
  label: string;
  active?: boolean;
}

export interface McHeaderNavigateDetail {
  href: string;
  /** "home", "nav-0", "nav-2-1", … */
  key: string;
}

const MOBILE_QUERY = '(max-width: 65.98rem)';
const SKIP_LABEL = 'Přeskočit na obsah';
const SKIP_HREF = '#main-content';
const TOOLTIP_ENTER_MS = 100;
const TOOLTIP_LEAVE_MS = 100;

let slottedSheetAdded = false;
function addSlottedSheet() {
  if (slottedSheetAdded) return;
  slottedSheetAdded = true;
  const sheet = new CSSStyleSheet();
  sheet.replaceSync(slottedStyles);
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
}

/** Attributes, slots and events: see README. */
export class McHeader extends LitElement {
  static styles = [unsafeCSS(carbonStyles), unsafeCSS(headerStyles)];

  static properties = {
    appTitle: { attribute: 'app-title' },
    homeHref: { attribute: 'home-href' },
    navItems: { attribute: 'nav-items', type: Array },
    actions: { type: Array },
    user: { type: Object },
    logout: { type: Boolean },
    logoutLabel: { attribute: 'logout-label' },
    language: { type: Object },
    openMenuLabel: { attribute: 'open-menu-label' },
    closeMenuLabel: { attribute: 'close-menu-label' },
    menuOpen: { type: Boolean, attribute: 'menu-open', reflect: true },
    _expanded: { state: true },
    _tooltip: { state: true },
    _panelGroups: { state: true },
    _slots: { state: true },
  };

  declare appTitle: string;
  declare homeHref: string;
  declare navItems: McHeaderNavItem[];
  declare actions: McHeaderAction[];
  declare user: McHeaderUser | undefined;
  declare logout: boolean;
  declare logoutLabel: string;
  declare language: McHeaderLanguage | undefined;
  declare openMenuLabel: string;
  declare closeMenuLabel: string;
  /** Reflected so page CSS can style slotted icons in the mobile menu. */
  declare menuOpen: boolean;

  declare private _expanded: number | undefined;
  declare private _tooltip: string | undefined;
  declare private _panelGroups: Set<number>;
  declare private _slots: Set<string>;

  #tooltipTimer = 0;
  #focusByMouse = false;
  #stopShrinkWrap?: () => void;
  #slotObserver = new MutationObserver(() => this.#readSlots());
  #mobile?: MediaQueryList;

  constructor() {
    super();
    this.appTitle = 'MetaCentrum';
    this.homeHref = '/';
    this.navItems = [];
    this.actions = [];
    this.logout = false;
    this.logoutLabel = 'Odhlásit se';
    this.openMenuLabel = 'Otevřít menu';
    this.closeMenuLabel = 'Zavřít menu';
    this.menuOpen = false;
    this._panelGroups = new Set();
    this._slots = new Set();
  }

  connectedCallback() {
    super.connectedCallback();
    addSlottedSheet();
    this.#readSlots();
    this.#slotObserver.observe(this, { childList: true, subtree: true, attributeFilter: ['slot'] });
    this.#mobile = window.matchMedia(MOBILE_QUERY);
    this.#mobile.addEventListener('change', this.#onBreakpoint);
    document.addEventListener('keydown', this.#onDocumentKeyDown);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.#slotObserver.disconnect();
    this.#mobile?.removeEventListener('change', this.#onBreakpoint);
    document.removeEventListener('keydown', this.#onDocumentKeyDown);
    this.#stopShrinkWrap?.();
    this.#stopShrinkWrap = undefined;
    clearTimeout(this.#tooltipTimer);
  }

  protected willUpdate(changed: PropertyValues<this>) {
    // Groups holding the current page start open
    if (changed.has('menuOpen') && this.menuOpen) {
      this._panelGroups = new Set(
        this.navItems.flatMap((item, i) => (item.children?.some((c) => c.active) ? [i] : [])),
      );
    }
  }

  protected updated(changed: PropertyValues<this>) {
    const header = this.renderRoot.querySelector<HTMLElement>('header')!;
    if (!this.#stopShrinkWrap) this.#stopShrinkWrap = shrinkWrapNav(header);
    else if (changed.has('navItems') && JSON.stringify(changed.get('navItems')) !== JSON.stringify(this.navItems)) {
      this.#stopShrinkWrap();
      this.#stopShrinkWrap = shrinkWrapNav(header);
    }
  }

  #readSlots() {
    const names = new Set(Array.from(this.children, (child) => child.slot).filter(Boolean));
    const same = names.size === this._slots.size && [...names].every((n) => this._slots.has(n));
    if (!same) this._slots = names;
  }

  #emit(type: string, detail?: unknown) {
    return this.dispatchEvent(new CustomEvent(type, { detail, bubbles: true, composed: true, cancelable: true }));
  }

  #onInternalLink(event: MouseEvent, href: string | undefined, key: string) {
    if (event.defaultPrevented || event.button !== 0 || href === undefined) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const detail: McHeaderNavigateDetail = { href, key };
    if (!this.#emit('mc-navigate', detail)) event.preventDefault();
  }

  #onBreakpoint = () => {
    if (!this.#mobile?.matches) this.menuOpen = false;
  };

  #onDocumentKeyDown = (event: KeyboardEvent) => {
    if (event.key !== 'Escape') return;
    if (this._tooltip) this.#setTooltip(undefined);
    if (this.menuOpen) {
      this.menuOpen = false;
      this.renderRoot.querySelector<HTMLElement>('.mc-header__menu-toggle')?.focus();
    }
  };

  #setTooltip(key: string | undefined, delay = 0) {
    clearTimeout(this.#tooltipTimer);
    if (delay) this.#tooltipTimer = window.setTimeout(() => (this._tooltip = key), delay);
    else this._tooltip = key;
  }

  #closeTooltip = () => this.#setTooltip(undefined, TOOLTIP_LEAVE_MS);

  #onMenuClick(event: MouseEvent, index: number) {
    const submenu = (event.currentTarget as HTMLElement).querySelector('.cds--header__menu');
    if (!submenu?.contains(event.target as Node)) event.preventDefault();
    this._expanded = this._expanded === index ? undefined : index;
  }

  #onMenuTitleKeyDown(event: KeyboardEvent, index: number) {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.stopPropagation();
    event.preventDefault();
    this._expanded = this._expanded === index ? undefined : index;
  }

  #onMenuKeyDown(event: KeyboardEvent, index: number) {
    if (event.key !== 'Escape' || this._expanded !== index) return;
    event.stopPropagation();
    event.preventDefault();
    this._expanded = undefined;
    (event.currentTarget as HTMLElement).querySelector<HTMLElement>('.cds--header__menu-title')?.focus();
  }

  #onMenuBlur(event: FocusEvent, index: number) {
    const submenu = (event.currentTarget as HTMLElement).querySelector('.cds--header__menu');
    if (!submenu?.contains(event.relatedTarget as Node) && this._expanded === index) this._expanded = undefined;
  }

  // Slot names must be unique, so an icon goes either in the bar or in the mobile menu
  #slot(name: string, where: 'bar' | 'panel') {
    const active = (where === 'panel') === this.menuOpen;
    return html`<slot name=${active ? name : `inactive-${name}`}></slot>`;
  }

  #navIcon(name: string, where: 'bar' | 'panel') {
    return this._slots.has(name) ? html`<span class="mc-header__nav-icon">${this.#slot(name, where)}</span>` : nothing;
  }

  #externalProps(item: McHeaderNavItem) {
    return item.external ? { target: '_blank', rel: 'noopener noreferrer' } : { target: undefined, rel: undefined };
  }

  #navLink(item: McHeaderNavItem, key: string) {
    const { target, rel } = this.#externalProps(item);
    return html`<li>
      <a
        href=${item.href ?? nothing}
        target=${target ?? nothing}
        rel=${rel ?? nothing}
        aria-current=${item.active ? 'true' : nothing}
        class="cds--header__menu-item ${item.active ? 'cds--header__menu-item--current' : ''}"
        tabindex="0"
        data-key=${key}
        @click=${(e: MouseEvent) => !item.external && this.#onInternalLink(e, item.href, key)}
        ><span class="cds--text-truncate--end"
          >${this.#navIcon(`nav-icon-${key.slice(4)}`, 'bar')}${item.label}${item.external ? launchIcon : nothing}</span
        ></a
      >
    </li>`;
  }

  #navMenu(item: McHeaderNavItem, index: number) {
    const expanded = this._expanded === index;
    const current = item.active || item.children!.some((c) => c.active);
    return html`<li
      class="cds--header__submenu"
      @keydown=${(e: KeyboardEvent) => this.#onMenuKeyDown(e, index)}
      @click=${(e: MouseEvent) => this.#onMenuClick(e, index)}
      @focusout=${(e: FocusEvent) => this.#onMenuBlur(e, index)}
    >
      <a
        aria-haspopup="menu"
        aria-expanded=${expanded ? 'true' : 'false'}
        class="cds--header__menu-item cds--header__menu-title ${current ? 'cds--header__menu-item--current' : ''}"
        href="#"
        tabindex="0"
        aria-label=${item.label}
        @keydown=${(e: KeyboardEvent) => this.#onMenuTitleKeyDown(e, index)}
        >${item.label}${chevronDownIcon('cds--header__menu-arrow')}</a
      >
      <ul aria-label=${item.label} class="cds--header__menu">
        ${item.children!.map((child, j) => this.#navLink(child, `nav-${index}-${j}`))}
      </ul>
    </li>`;
  }

  #globalAction(key: string, label: string, content: unknown, onClick: () => void, opts: { active?: boolean; className?: string } = {}) {
    const open = this._tooltip === key;
    const tooltipId = `tooltip-${key}`;
    return html`<span
      class="cds--popover-container cds--popover--caret cds--popover--high-contrast cds--popover--bottom-end cds--tooltip cds--icon-tooltip ${open ? 'cds--popover--open' : ''}"
      @mouseleave=${this.#closeTooltip}
      ><div class="cds--tooltip-trigger__wrapper">
        <button
          aria-label=${label}
          aria-labelledby=${tooltipId}
          class="${opts.className ?? ''} cds--header__action ${opts.active ? 'cds--header__action--active' : ''} cds--btn cds--btn--lg cds--layout--size-lg cds--btn--ghost cds--btn--icon-only"
          type="button"
          data-key=${key}
          @click=${() => {
            this.#setTooltip(undefined);
            onClick();
          }}
          @mouseenter=${() => this.#setTooltip(key, TOOLTIP_ENTER_MS)}
          @mouseleave=${this.#closeTooltip}
          @mousedown=${() => (this.#focusByMouse = true)}
          @focus=${() => !this.#focusByMouse && this.#setTooltip(key)}
          @blur=${() => {
            this.#setTooltip(undefined);
            this.#focusByMouse = false;
          }}
        >
          ${content}
        </button>
      </div>
      <span
        aria-hidden=${open ? 'false' : 'true'}
        id=${tooltipId}
        role="tooltip"
        class="cds--popover"
        @mouseenter=${() => this.#setTooltip(key, TOOLTIP_ENTER_MS)}
        ><span class="cds--popover-content cds--tooltip-content">${label}</span><span class="cds--popover-caret"></span></span
    ></span>`;
  }

  #user(user: McHeaderUser, name: TemplateResult) {
    const content = html`<span class="mc-header__avatar" aria-hidden="true"
        >${user.avatarUrl ? html`<img src=${user.avatarUrl} alt="" />` : userIcon}</span
      ><span class="mc-header__user-name">${name}</span>${user.href ? launchIcon : nothing}`;
    return user.href
      ? html`<a class="mc-header__user" href=${user.href} target="_blank" rel="noopener noreferrer">${content}</a>`
      : html`<div class="mc-header__user">${content}</div>`;
  }

  #onAction(index: number) {
    this.#emit('mc-action', { index });
  }

  #panel() {
    const { navItems, actions, user, language } = this;
    const hasFooter = actions.length > 0 || user || language;
    const run = (fn: () => void) => () => {
      fn();
      this.menuOpen = false;
    };
    const panelLink = (item: McHeaderNavItem, key: string) => {
      const { target, rel } = this.#externalProps(item);
      return html`<a
        href=${item.href ?? nothing}
        target=${target ?? nothing}
        rel=${rel ?? nothing}
        class="mc-header__panel-link"
        aria-current=${item.active ? 'page' : nothing}
        data-key=${`panel-${key}`}
        @click=${(e: MouseEvent) => !item.external && this.#onInternalLink(e, item.href, key)}
        >${this.#navIcon(`nav-icon-${key.slice(4)}`, 'panel')}${item.label}${item.external ? launchIcon : nothing}</a
      >`;
    };
    const panelGroup = (item: McHeaderNavItem, index: number) => {
      const open = this._panelGroups.has(index);
      const current = item.active || item.children!.some((c) => c.active);
      const toggle = () => {
        const groups = new Set(this._panelGroups);
        if (open) groups.delete(index);
        else groups.add(index);
        this._panelGroups = groups;
      };
      return html`<button
          type="button"
          class="mc-header__panel-link mc-header__panel-group"
          aria-expanded=${open ? 'true' : 'false'}
          data-current=${current ? 'true' : nothing}
          data-key=${`panel-group-${index}`}
          @click=${toggle}
        >
          ${this.#navIcon(`nav-icon-${index}`, 'panel')}${item.label}${chevronDownIcon('mc-header__panel-chevron')}
        </button>
        ${open
          ? html`<ul class="mc-header__panel-sublist">
              ${item.children!.map((child, j) => html`<li>${panelLink(child, `nav-${index}-${j}`)}</li>`)}
            </ul>`
          : nothing}`;
    };

    return html`<div
      id="menu"
      class="mc-header__panel"
      @click=${(e: MouseEvent) => (e.target as HTMLElement).closest('a') && (this.menuOpen = false)}
    >
      ${navItems.length > 0
        ? html`<nav aria-label="Menu">
            <ul class="mc-header__panel-list">
              ${navItems.map(
                (item, i) => html`<li>${item.children ? panelGroup(item, i) : panelLink(item, `nav-${i}`)}</li>`,
              )}
            </ul>
          </nav>`
        : nothing}
      ${hasFooter
        ? html`<div class="mc-header__panel-footer">
            ${user ? this.#user(user, html`${user.firstName} ${user.lastName}`) : nothing}
            ${actions.map(
              (action, i) => html`<button
                type="button"
                class="mc-header__panel-action"
                aria-pressed=${action.active === undefined ? nothing : String(action.active)}
                data-key=${`panel-action-${i}`}
                @click=${run(() => this.#onAction(i))}
              >
                ${this.#slot(`action-icon-${i}`, 'panel')}${action.label}
              </button>`,
            )}
            ${user && this.logout
              ? html`<button type="button" class="mc-header__panel-action" @click=${run(() => this.#emit('mc-logout'))}>
                  ${logoutIcon}${this.logoutLabel}
                </button>`
              : nothing}
            ${language
              ? html`<button
                  type="button"
                  class="mc-header__panel-action"
                  aria-label=${language.ariaLabel ?? language.label}
                  @click=${run(() => this.#emit('mc-language'))}
                >
                  <span class="mc-header__panel-language">${language.label}</span>${language.ariaLabel}
                </button>`
              : nothing}
          </div>`
        : nothing}
    </div>`;
  }

  render() {
    const { appTitle, navItems, actions, user, language } = this;
    const hasMenu = navItems.length > 0 || actions.length > 0 || Boolean(user) || Boolean(language);
    const menuLabel = this.menuOpen ? this.closeMenuLabel : this.openMenuLabel;

    return html`<header aria-label=${appTitle} class="cds--header mc-header" part="header">
      <a class="cds--skip-to-content" href=${SKIP_HREF} tabindex="0">${SKIP_LABEL}</a
      ><a
        href=${this.homeHref}
        aria-label=${appTitle}
        class="cds--header__name"
        data-key="home"
        @click=${(e: MouseEvent) => this.#onInternalLink(e, this.homeHref, 'home')}
        ><span><slot name="logo"><img class="mc-header__logo" alt="" src=${logoUrl} /></slot></span
      ></a>
      ${navItems.length > 0
        ? html`<nav aria-label=${appTitle} class="cds--header__nav">
            <ul class="cds--header__menu-bar">
              ${navItems.map((item, i) => (item.children ? this.#navMenu(item, i) : this.#navLink(item, `nav-${i}`)))}
            </ul>
          </nav>`
        : nothing}
      <div class="cds--header__global">
        ${actions.length > 0
          ? html`<div class="mc-header__section">
              ${actions.map((action, i) =>
                this.#globalAction(`action-${i}`, action.label, this.#slot(`action-icon-${i}`, 'bar'), () => this.#onAction(i), {
                  active: action.active,
                }),
              )}
            </div>`
          : nothing}
        ${user
          ? html`<div class="mc-header__section">
              ${this.#user(user, html`${user.firstName}<br />${user.lastName}`)}
              ${this.logout
                ? this.#globalAction('logout', this.logoutLabel, logoutIcon, () => this.#emit('mc-logout'))
                : nothing}
            </div>`
          : nothing}
        ${language
          ? html`<div class="mc-header__section">
              ${this.#globalAction('language', language.ariaLabel ?? language.label, language.label, () => this.#emit('mc-language'), {
                className: 'mc-header__language',
              })}
            </div>`
          : nothing}
      </div>
      ${hasMenu
        ? html`<button
              aria-expanded=${this.menuOpen ? 'true' : 'false'}
              aria-controls="menu"
              aria-label=${menuLabel}
              class="mc-header__menu-toggle cds--header__action cds--header__menu-trigger ${this.menuOpen ? 'cds--header__action--active' : ''} cds--header__menu-toggle cds--header__menu-toggle__hidden"
              title=${menuLabel}
              type="button"
              @click=${() => (this.menuOpen = !this.menuOpen)}
            >
              ${this.menuOpen ? closeIcon : menuIcon}
            </button>
            ${this.menuOpen ? this.#panel() : nothing}`
        : nothing}
    </header>`;
  }
}

if (typeof customElements !== 'undefined' && !customElements.get('mc-header')) {
  customElements.define('mc-header', McHeader);
}

declare global {
  interface HTMLElementTagNameMap {
    'mc-header': McHeader;
  }
}
