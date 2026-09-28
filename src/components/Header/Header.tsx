import { Launch, Logout, User } from '@carbon/icons-react';
import {
  Header as CarbonHeader,
  HeaderGlobalAction,
  HeaderGlobalBar,
  HeaderMenu,
  HeaderMenuButton,
  HeaderMenuItem,
  HeaderName,
  HeaderNavigation,
  SkipToContent,
} from '@carbon/react';
import { useEffect, useId, useState, type ElementType, type ReactNode } from 'react';
import logoUrl from '../../assets/metacentrum-logo.svg';
import './Header.css';
import { MobileMenu } from './MobileMenu';
import { useShrinkWrapNav } from './useShrinkWrapNav';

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

const MOBILE_QUERY = '(max-width: 65.98rem)';

function DefaultLogo() {
  return <img className="mc-header__logo" src={logoUrl} alt="" />;
}

function NavLink({ item, linkAs }: { item: HeaderNavItem; linkAs?: ElementType }) {
  const linkProps = item.external
    ? { target: '_blank', rel: 'noopener noreferrer' }
    : linkAs && { as: linkAs };
  return (
    <HeaderMenuItem href={item.href} isCurrentPage={item.active} {...linkProps}>
      {item.icon && <span className="mc-header__nav-icon">{item.icon}</span>}
      {item.label}
      {item.external && <Launch className="mc-header__external-icon" aria-label="(otevře se v novém panelu)" />}
    </HeaderMenuItem>
  );
}

export function Header({
  title = 'MetaCentrum',
  logo = <DefaultLogo />,
  homeHref = '/',
  navItems = [],
  linkAs,
  actions = [],
  user,
  onLogout,
  logoutLabel = 'Odhlásit se',
  language,
  openMenuLabel = 'Otevřít menu',
  closeMenuLabel = 'Zavřít menu',
}: HeaderProps) {
  const id = useId();
  const panelId = `${id}-menu`;
  const [menuOpen, setMenuOpen] = useState(false);
  const UserTag = user?.href ? 'a' : 'div';
  useShrinkWrapNav(id, [navItems]);

  // Close on Escape and when the screen grows past the breakpoint
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      document.getElementById(id)?.querySelector<HTMLElement>('.mc-header__menu-toggle')?.focus();
    };
    const mobile = window.matchMedia(MOBILE_QUERY);
    const onChange = () => !mobile.matches && setMenuOpen(false);
    document.addEventListener('keydown', onKeyDown);
    mobile.addEventListener('change', onChange);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      mobile.removeEventListener('change', onChange);
    };
  }, [menuOpen, id]);

  const hasMenu = navItems.length > 0 || actions.length > 0 || Boolean(user) || Boolean(language);

  return (
    <CarbonHeader {...{ id }} aria-label={title} className="mc-header">
      <SkipToContent>Přeskočit na obsah</SkipToContent>
      {/* Carbon defaults the prefix to "IBM" */}
      <HeaderName href={homeHref} prefix="" aria-label={title} {...(linkAs && { as: linkAs })}>
        {logo}
      </HeaderName>

      {navItems.length > 0 && (
        <HeaderNavigation aria-label={title}>
          {navItems.map((item) =>
            item.children ? (
              <HeaderMenu
                key={item.label}
                menuLinkName={item.label}
                aria-label={item.label}
                isCurrentPage={item.active || item.children.some((c) => c.active)}
              >
                {item.children.map((child) => (
                  <NavLink key={child.label} item={child} linkAs={linkAs} />
                ))}
              </HeaderMenu>
            ) : (
              <NavLink key={item.label} item={item} linkAs={linkAs} />
            ),
          )}
        </HeaderNavigation>
      )}

      <HeaderGlobalBar>
        {actions.length > 0 && (
          <div className="mc-header__section">
            {actions.map((action) => (
              <HeaderGlobalAction
                key={action.label}
                aria-label={action.label}
                onClick={action.onClick}
                isActive={action.active}
                tooltipAlignment="end"
              >
                {action.icon}
              </HeaderGlobalAction>
            ))}
          </div>
        )}
        {user && (
          <div className="mc-header__section">
            <UserTag
              className="mc-header__user"
              {...(user.href
                ? { href: user.href, target: '_blank', rel: 'noopener noreferrer' }
                : {})}
            >
              <span className="mc-header__avatar" aria-hidden="true">
                {user.avatarUrl ? <img src={user.avatarUrl} alt="" /> : <User size={32} />}
              </span>
              <span className="mc-header__user-name">
                {user.firstName}
                <br />
                {user.lastName}
              </span>
              {user.href && (
                <Launch className="mc-header__external-icon" aria-label="(otevře se v novém panelu)" />
              )}
            </UserTag>
            {onLogout && (
              <HeaderGlobalAction aria-label={logoutLabel} onClick={onLogout} tooltipAlignment="end">
                <Logout size={24} />
              </HeaderGlobalAction>
            )}
          </div>
        )}
        {language && (
          <div className="mc-header__section">
            <HeaderGlobalAction
              aria-label={language.ariaLabel ?? language.label}
              onClick={language.onClick}
              tooltipAlignment="end"
              className="mc-header__language"
            >
              {language.label}
            </HeaderGlobalAction>
          </div>
        )}
      </HeaderGlobalBar>

      {hasMenu && (
        <>
          {/* Carbon hides this above lg */}
          <HeaderMenuButton
            className="mc-header__menu-toggle"
            aria-label={menuOpen ? closeMenuLabel : openMenuLabel}
            aria-expanded={menuOpen}
            aria-controls={panelId}
            isActive={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          />
          {menuOpen && (
            <MobileMenu
              id={panelId}
              navItems={navItems}
              linkAs={linkAs}
              actions={actions}
              user={user}
              onLogout={onLogout}
              logoutLabel={logoutLabel}
              language={language}
              onNavigate={() => setMenuOpen(false)}
            />
          )}
        </>
      )}
    </CarbonHeader>
  );
}
