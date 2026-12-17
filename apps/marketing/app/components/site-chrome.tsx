import { isModularPublicPath } from '../../../../packages/marketing/modular-release';
import { V2_PRIMARY, V2_SECONDARY, v2ReviewPath } from '../../../../packages/marketing/public-sitemap-v2';
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router';
import {
  PUBLIC_NAVIGATION,
  SECONDARY_NAVIGATION,
  activePublicCategory,
} from '../../../../packages/marketing/public-navigation';
export function MarketingHeader({
  appOrigin = '',
  preview = false,
  fullHeightHomeNavigation = false,
}: { appOrigin?: string; preview?: boolean; fullHeightHomeNavigation?: boolean }) {
  const location = useLocation();
  const { pathname } = location;
  const mobileMenu = useRef<HTMLDetailsElement>(null);
  const header = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<string | null>(null);

  const standalone = Boolean(appOrigin);
  const navItems = standalone ? V2_PRIMARY.map(p=>({label:p.title,href:p.href})) : PUBLIC_NAVIGATION.filter(item=>item.href!=='/contact');
  const active = activePublicCategory(pathname);
  const current = (href: string) =>
    pathname.replace(/\/+$/, '') === href ? 'page' : active === href ? 'location' : undefined;
  useEffect(() => {
    setOpen(null);
    if (mobileMenu.current) mobileMenu.current.open = false;
  }, [location.key]);
  useEffect(() => {
    const outside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) {
        setOpen(null);
        if (mobileMenu.current) mobileMenu.current.open = false;
      }
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (open) {
        header.current?.querySelector<HTMLButtonElement>('[aria-controls="' + open + '"]')?.focus();
        setOpen(null);
      } else if (mobileMenu.current?.open) {
        mobileMenu.current.open = false;
        mobileMenu.current.querySelector('summary')?.focus();
      }
    };
    const resize = () => {
      setOpen(null);
      if (mobileMenu.current) mobileMenu.current.open = false;
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    window.addEventListener('resize', resize);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
      window.removeEventListener('resize', resize);
    };
  }, [open]);
  const items = (mode: string) =>
    navItems.map((item) => {
      const children = (standalone ? V2_SECONDARY : SECONDARY_NAVIGATION)[item.href]?.filter(p=>!standalone||preview||isModularPublicPath(p.href)||!v2ReviewPath(p.href));
      const id = mode + '-' + item.href.slice(1) + '-pages';
      return (
        <div
          className="pi-nav-group"
          key={item.href}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node) && open === id)
              setOpen(null);
          }}
        >
          <div className="pi-nav-top">
            <Link to={item.href} aria-current={current(item.href)} onClick={() => setOpen(null)}>
              {item.label}
            </Link>
            {Boolean(children?.length) && (
              <button
                type="button"
                className="pi-nav-toggle"
                aria-label={item.label + ' pages'}
                aria-expanded={open === id}
                aria-controls={id}
                onClick={() => setOpen(open === id ? null : id)}
                onKeyDown={(event) => {
                  if (event.key === 'ArrowDown') {
                    event.preventDefault();
                    setOpen(id);
                    requestAnimationFrame(() =>
                      document.getElementById(id)?.querySelector('a')?.focus(),
                    );
                  }
                }}
              >
                <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
                  <path d="m3 6 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </button>
            )}
          </div>
          {Boolean(children?.length) && (
            <div className="pi-nav-submenu" id={id} hidden={open !== id}>
              {children?.map((child) => (
                <Link
                  key={child.label+'-'+child.href}
                  to={child.href}
                  onClick={() => {
                    setOpen(null);
                    if (mobileMenu.current) mobileMenu.current.open = false;
                  }}
                >
                  {child.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      );
    });
  return (
    <div className="mkt-header-wrap" ref={header}>
      <div className="site-container">
        <header className="site-header mkt-site-header">
          <div className="mkt-header-identity">
            <Link
              className="brand mkt-brand"
              to="/"
              aria-label="ProInspect home"
              aria-current={pathname === '/' ? 'page' : undefined}
            >
              ProInspect<span>PROPERTY SERVICES</span>
            </Link>
            <div className="mkt-header-actions">
              <Link className="button mkt-header-book" to="/contact">
                Contact Us
              </Link>
            </div>
          </div>
          <div className="mkt-header-navigation" style={{ minHeight: 55 }}>
            <nav
              aria-label="Primary navigation"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '0 clamp(0.75rem, 1.4vw, 1.5rem)',
                minWidth: 0,
              }}
            >
              {navItems
                .filter(
                  (item) =>
                    item.href !== '/tenants' &&
                    item.href !== '/modular' &&
                    (standalone || pathname !== '/' || item.href !== '/information'),
                )
                .map((item) => {
                  const destination = item.href === '/information' ? '/about' : item.href;
                  const activeItem =
                    current(destination) ?? (destination !== item.href && current(item.href) ? 'location' : undefined);
                  return (
                    <Link
                      key={item.href}
                      to={destination}
                      aria-current={activeItem}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        minHeight: 44,
                        fontSize: '0.875rem',
                        color: activeItem ? '#f0d2a3' : '#eef8f5',
                        borderBottom: `2px solid ${activeItem ? '#f0d2a3' : 'transparent'}`,
                      }}
                    >
                      {item.label}
                    </Link>
                  );
                })}
            </nav>
          </div>
        </header>
      </div>
    </div>
  );
}
export function MarketingFooter(_props: { appOrigin?: string } = {}) {
  return (
    <footer className="site-footer mkt-site-footer">
      <div className="site-container">
        <div className="mkt-footer-top pi-footer-compact">
          <div className="mkt-footer-intro">
            <Link className="brand inverse" to="/">
              ProInspect<span>PROPERTY SERVICES</span>
            </Link>
            <p>
              Providing innovative property solutions and practical support across residential and
              commercial properties, shared spaces and building projects in Western Australia.
            </p>
          </div>
          <nav className="pi-footer-actions" aria-label="Footer navigation">
            <Link to="/help-centre">Help Centre</Link>
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact Us</Link>
          </nav>
        </div>
        <div className="mkt-footer-bottom pi-footer-legal">
          <span>
            © {new Date().getFullYear()} ProInspect Property Services Pty Ltd · ABN 52 703 550 609 ·
            ACN 703 550 609
          </span>
        </div>
      </div>
    </footer>
  );
}
