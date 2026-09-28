import { ChevronDown, Launch, Logout, User } from '@carbon/icons-react';
import { useState, type ElementType, type MouseEvent } from 'react';
import type { HeaderAction, HeaderLanguage, HeaderNavItem, HeaderUser } from './Header';

export interface MobileMenuProps {
  id: string;
  navItems: HeaderNavItem[];
  linkAs?: ElementType;
  actions: HeaderAction[];
  user?: HeaderUser;
  onLogout?: () => void;
  logoutLabel: string;
  language?: HeaderLanguage;
  onNavigate: () => void;
}

function PanelLink({ item, linkAs }: { item: HeaderNavItem; linkAs?: ElementType }) {
  const Link = item.external ? 'a' : (linkAs ?? 'a');
  const externalProps = item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {};
  return (
    <Link
      href={item.href}
      className="mc-header__panel-link"
      aria-current={item.active ? 'page' : undefined}
      {...externalProps}
    >
      {item.icon && <span className="mc-header__nav-icon">{item.icon}</span>}
      {item.label}
      {item.external && <Launch className="mc-header__external-icon" aria-label="(otevře se v novém panelu)" />}
    </Link>
  );
}

function PanelGroup({ item, linkAs }: { item: HeaderNavItem; linkAs?: ElementType }) {
  const hasActiveChild = item.children?.some((c) => c.active) ?? false;
  // Start open if it holds the current page
  const [open, setOpen] = useState(hasActiveChild);
  return (
    <>
      <button
        type="button"
        className="mc-header__panel-link mc-header__panel-group"
        aria-expanded={open}
        data-current={item.active || hasActiveChild || undefined}
        onClick={() => setOpen((o) => !o)}
      >
        {item.icon && <span className="mc-header__nav-icon">{item.icon}</span>}
        {item.label}
        <ChevronDown className="mc-header__panel-chevron" aria-hidden="true" />
      </button>
      {open && (
        <ul className="mc-header__panel-sublist">
          {item.children?.map((child) => (
            <li key={child.label}>
              <PanelLink item={child} linkAs={linkAs} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

/** Small-screen dropdown with everything the full header shows. */
export function MobileMenu({
  id,
  navItems,
  linkAs,
  actions,
  user,
  onLogout,
  logoutLabel,
  language,
  onNavigate,
}: MobileMenuProps) {
  // Close after following a link
  const handleClick = (event: MouseEvent) => {
    if ((event.target as HTMLElement).closest('a')) onNavigate();
  };
  const run = (fn: () => void) => () => {
    fn();
    onNavigate();
  };

  const hasFooter = actions.length > 0 || user || language;
  const UserTag = user?.href ? 'a' : 'div';

  return (
    <div id={id} className="mc-header__panel" onClick={handleClick}>
      {navItems.length > 0 && (
        <nav aria-label="Menu">
          <ul className="mc-header__panel-list">
            {navItems.map((item) => (
              <li key={item.label}>
                {item.children ? (
                  <PanelGroup item={item} linkAs={linkAs} />
                ) : (
                  <PanelLink item={item} linkAs={linkAs} />
                )}
              </li>
            ))}
          </ul>
        </nav>
      )}

      {hasFooter && (
        <div className="mc-header__panel-footer">
          {user && (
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
                {user.firstName} {user.lastName}
              </span>
              {user.href && (
                <Launch className="mc-header__external-icon" aria-label="(otevře se v novém panelu)" />
              )}
            </UserTag>
          )}
          {actions.map((action) => (
            <button
              key={action.label}
              type="button"
              className="mc-header__panel-action"
              aria-pressed={action.active}
              onClick={run(action.onClick)}
            >
              {action.icon}
              {action.label}
            </button>
          ))}
          {user && onLogout && (
            <button type="button" className="mc-header__panel-action" onClick={run(onLogout)}>
              <Logout size={24} />
              {logoutLabel}
            </button>
          )}
          {language && (
            <button
              type="button"
              className="mc-header__panel-action"
              aria-label={language.ariaLabel ?? language.label}
              onClick={run(language.onClick)}
            >
              <span className="mc-header__panel-language">{language.label}</span>
              {language.ariaLabel}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
