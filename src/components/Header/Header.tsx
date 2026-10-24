import { useEffect, useLayoutEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from 'react';
import '../../elements/Header/mc-header';
import type { McHeader, McHeaderNavigateDetail, McHeaderNavItem } from '../../elements/Header/mc-header';

export interface HeaderNavItem {
  label: string;
  href?: string;
  active?: boolean;
  /** Opens in a new tab and shows an external-link icon. */
  external?: boolean;
  /** Turns the item into a dropdown. */
  children?: HeaderNavItem[];
  /** Leading icon. Not shown on a desktop dropdown trigger. */
  icon?: ReactNode;
}

export interface HeaderUser {
  firstName: string;
  lastName: string;
  avatarUrl?: string;
  /** Makes the name a link, e.g. to a profile (opens in a new tab). */
  href?: string;
}

export interface HeaderLanguage {
  label: string;
  /** Accessible name */
  ariaLabel?: string;
  onClick: () => void;
}

export interface HeaderAction {
  label: string;
  icon: ReactNode;
  onClick: () => void;
  active?: boolean;
}

export interface HeaderProps {
  title?: string;
  /** Defaults to the MetaCentrum logo. */
  logo?: ReactNode;
  homeHref?: string;
  navItems?: HeaderNavItem[];
  /**
   * Router link for internal links (SPAs). Gets `href`, so wrap React Router's Link:
   *   forwardRef(({ href, ...rest }, ref) => <Link ref={ref} to={href} {...rest} />)
   */
  linkAs?: ElementType;
  /** App-specific buttons, before the user area. */
  actions?: HeaderAction[];
  /** Omit to hide the user area and logout. */
  user?: HeaderUser;
  onLogout?: () => void;
  logoutLabel?: string;
  language?: HeaderLanguage;
  /** Hamburger button labels. */
  openMenuLabel?: string;
  closeMenuLabel?: string;
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'mc-header': import('react').DetailedHTMLProps<import('react').HTMLAttributes<McHeader>, McHeader>;
    }
  }
}

const SLOT_STYLE: CSSProperties = { display: 'contents' };

function toElementItem({ icon: _icon, children, ...item }: HeaderNavItem): McHeaderNavItem {
  return children ? { ...item, children: children.map(toElementItem) } : item;
}

export function Header({
  title = 'MetaCentrum',
  logo,
  homeHref = '/',
  navItems = [],
  linkAs: LinkAs,
  actions = [],
  user,
  onLogout,
  logoutLabel = 'Odhlásit se',
  language,
  openMenuLabel = 'Otevřít menu',
  closeMenuLabel = 'Zavřít menu',
}: HeaderProps) {
  const ref = useRef<McHeader>(null);
  const routerLinks = useRef<HTMLDivElement>(null);
  const callbacks = useRef({ actions, onLogout, language });
  callbacks.current = { actions, onLogout, language };

  // Properties: React 18 would stringify objects into attributes
  useLayoutEffect(() => {
    const el = ref.current!;
    el.appTitle = title;
    el.homeHref = homeHref;
    el.navItems = navItems.map(toElementItem);
    el.actions = actions.map(({ label, active }) => ({ label, active }));
    el.user = user;
    el.logout = Boolean(onLogout);
    el.logoutLabel = logoutLabel;
    el.language = language && { label: language.label, ariaLabel: language.ariaLabel };
    el.openMenuLabel = openMenuLabel;
    el.closeMenuLabel = closeMenuLabel;
  });

  useEffect(() => {
    const el = ref.current!;
    const onAction = (e: Event) => callbacks.current.actions[(e as CustomEvent<{ index: number }>).detail.index]?.onClick();
    const onLogoutEvent = () => callbacks.current.onLogout?.();
    const onLanguage = () => callbacks.current.language?.onClick();
    const onNavigate = (e: Event) => {
      const { key } = (e as CustomEvent<McHeaderNavigateDetail>).detail;
      const link = routerLinks.current?.querySelector<HTMLElement>(`[data-mc-link="${key}"]`);
      if (!link) return;
      e.preventDefault();
      link.click();
    };
    el.addEventListener('mc-action', onAction);
    el.addEventListener('mc-logout', onLogoutEvent);
    el.addEventListener('mc-language', onLanguage);
    el.addEventListener('mc-navigate', onNavigate);
    return () => {
      el.removeEventListener('mc-action', onAction);
      el.removeEventListener('mc-logout', onLogoutEvent);
      el.removeEventListener('mc-language', onLanguage);
      el.removeEventListener('mc-navigate', onNavigate);
    };
  }, []);

  return (
    <mc-header ref={ref}>
      {logo !== undefined && (
        <span slot="logo" style={SLOT_STYLE}>
          {logo}
        </span>
      )}
      {navItems.map((item, i) => [
        item.icon && (
          <span key={`nav-icon-${i}`} slot={`nav-icon-${i}`} style={SLOT_STYLE}>
            {item.icon}
          </span>
        ),
        item.children?.map(
          (child, j) =>
            child.icon && (
              <span key={`nav-icon-${i}-${j}`} slot={`nav-icon-${i}-${j}`} style={SLOT_STYLE}>
                {child.icon}
              </span>
            ),
        ),
      ])}
      {actions.map((action, i) => (
        <span key={`action-icon-${i}`} slot={`action-icon-${i}`} style={SLOT_STYLE}>
          {action.icon}
        </span>
      ))}
      {/* Unslotted, so hidden; clicked to route internal links */}
      {LinkAs && (
        <div ref={routerLinks} hidden>
          <LinkAs href={homeHref} data-mc-link="home" tabIndex={-1} />
          {navItems.map((item, i) =>
            item.children
              ? item.children.map(
                  (child, j) =>
                    !child.external &&
                    child.href !== undefined && (
                      <LinkAs key={`${i}-${j}`} href={child.href} data-mc-link={`nav-${i}-${j}`} tabIndex={-1} />
                    ),
                )
              : !item.external &&
                item.href !== undefined && <LinkAs key={i} href={item.href} data-mc-link={`nav-${i}`} tabIndex={-1} />,
          )}
        </div>
      )}
    </mc-header>
  );
}
