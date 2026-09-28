import type { ReactNode } from 'react';
import cesnetLogoUrl from '../../assets/cesnet-logo.svg';
import einfraLogoUrl from '../../assets/einfra-logo.svg';
import metacentrumLogoUrl from '../../assets/metacentrum-logo.svg';
import './Footer.css';

export interface FooterLogo {
  src: string;
  alt: string;
  href?: string;
}

export interface FooterProps {
  /** First row - a short description of the app. */
  info?: ReactNode;
  /** Defaults to MetaCentrum, CESNET and e-INFRA CZ. */
  logos?: FooterLogo[];
  /** e.g. "© 2026 CESNET" */
  copyright?: ReactNode;
}

const DEFAULT_LOGOS: FooterLogo[] = [
  { src: metacentrumLogoUrl, alt: 'MetaCentrum', href: 'https://metacentrum.cz' },
  { src: cesnetLogoUrl, alt: 'CESNET', href: 'https://www.cesnet.cz' },
  { src: einfraLogoUrl, alt: 'e-INFRA CZ', href: 'https://www.e-infra.cz' },
];

export function Footer({ info, logos = DEFAULT_LOGOS, copyright }: FooterProps) {
  return (
    <footer className="mc-footer">
      <div className="mc-footer__inner">
        {info && <div className="mc-footer__info">{info}</div>}

        {logos.length > 0 && (
          <ul className="mc-footer__logos">
            {logos.map((logo) => (
              <li key={logo.alt}>
                {logo.href ? (
                  <a href={logo.href} target="_blank" rel="noopener noreferrer">
                    <img className="mc-footer__logo" src={logo.src} alt={logo.alt} />
                  </a>
                ) : (
                  <img className="mc-footer__logo" src={logo.src} alt={logo.alt} />
                )}
              </li>
            ))}
          </ul>
        )}

        {copyright && <p className="mc-footer__copyright">{copyright}</p>}
      </div>
    </footer>
  );
}
