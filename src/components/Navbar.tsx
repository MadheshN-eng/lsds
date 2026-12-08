import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { SERVICE_CATEGORIES, type RoutePath } from '../data/lumiereData';
import { WebsiteButton } from './WebsiteButton';

type NavbarProps = {
  currentPath: RoutePath;
  onNavigate: (path: RoutePath) => void;
};

const NAV_ITEMS: { path: RoutePath; label: string; hasDropdown?: boolean }[] = [
  { path: '/', label: 'Home' },
  { path: '/services', label: 'Services', hasDropdown: true },
  { path: '/about', label: 'About Us' },
  { path: '/industries', label: 'Industries' },
];

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const mobileDropdownRef = useRef<HTMLDivElement | null>(null);

  // Sliding gold pill measurement for desktop nav
  const desktopNavRef = useRef<HTMLElement | null>(null);
  const desktopBtnRefs = useRef<Record<string, HTMLElement | null>>({});
  const [pill, setPill] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  const activeNavKey = currentPath.startsWith('/services') ? '/services' : currentPath;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(target) &&
        (!mobileDropdownRef.current || !mobileDropdownRef.current.contains(target))
      ) {
        setServicesOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setServicesOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const measurePill = () => {
    const navEl = desktopNavRef.current;
    const activeEl = desktopBtnRefs.current[activeNavKey];
    if (!navEl || !activeEl) {
      setPill((prev) => (prev.ready ? { ...prev, ready: false } : prev));
      return;
    }
    const navRect = navEl.getBoundingClientRect();
    const activeRect = activeEl.getBoundingClientRect();
    setPill({
      left: activeRect.left - navRect.left,
      width: activeRect.width,
      ready: true,
    });
  };

  useLayoutEffect(() => {
    measurePill();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeNavKey]);

  useEffect(() => {
    const navEl = desktopNavRef.current;
    if (!navEl) return;
    const observer = new ResizeObserver(measurePill);
    observer.observe(navEl);
    window.addEventListener('resize', measurePill);
    document.fonts?.ready?.then(measurePill);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measurePill);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeNavKey]);

  const handleLinkClick = (path: RoutePath) => {
    setServicesOpen(false);
    onNavigate(path);
  };

  const isConsultation = currentPath === '/consultation';

  return (
    <header
      className={`sticky top-0 z-50 backdrop-blur-md transition-all duration-300 border-b ${
        scrolled
          ? 'border-[#c6a15b]/25 shadow-[0_10px_30px_rgba(4,10,22,0.22)]'
          : 'border-[var(--border-subtle)]'
      }`}
      style={{
        backgroundColor: scrolled ? 'var(--nav-bg-scrolled)' : 'var(--nav-bg)',
      }}
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-8 xl:px-[112px]">
        <div className="flex items-center justify-between gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-6 py-[14px] md:py-[16px]">
          {/* Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleLinkClick('/')}
            className="justify-self-start flex flex-col items-start shrink-0 cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c6a15b] rounded"
          >
            <span className="font-heading font-extrabold text-[17px] md:text-[22px] leading-[20px] md:leading-[24px] tracking-[1.4px] text-[var(--text-primary)]">
              LUMIERE
            </span>
            <span className="font-semibold text-[7.7px] md:text-[9px] leading-[13px] md:leading-[15px] tracking-[0.35px] md:tracking-[1px] text-[var(--text-muted)]">
              SECURITY &amp; DETECTIVE SERVICES
            </span>
          </button>

          {/* Desktop Navigation with Sliding Gold Oval Toggle & Services Dropdown */}
          <nav
            ref={desktopNavRef}
            aria-label="Primary navigation"
            className="relative hidden md:inline-flex justify-self-center items-center gap-1 lg:gap-1.5"
          >
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute left-0 top-0 bottom-0 rounded-full bg-[#c6a15b] shadow-[0_2px_12px_rgba(198,161,91,0.38)] transition-all duration-300 ease-out ${
                pill.ready ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                transform: `translateX(${pill.left}px)`,
                width: `${pill.width}px`,
              }}
            />

            {NAV_ITEMS.map((item) => {
              const isActive = activeNavKey === item.path;
              if (item.hasDropdown) {
                return (
                  <div
                    key={item.path}
                    ref={(el) => {
                      dropdownRef.current = el;
                      desktopBtnRefs.current[item.path] = el;
                    }}
                    className="relative inline-flex items-center"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <div
                      className={`relative z-10 inline-flex items-center rounded-full transition-colors duration-200 ${
                        isActive
                          ? `font-semibold text-[#101f3b] ${!pill.ready ? 'bg-[#c6a15b]' : ''}`
                          : 'font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <button
                        type="button"
                        aria-current={isActive ? 'page' : undefined}
                        onClick={() => handleLinkClick('/services')}
                        className="cursor-pointer rounded-l-full pl-3.5 lg:pl-4 pr-0.5 py-[7px] text-[13px] lg:text-[14px] leading-[20px] whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c6a15b]"
                      >
                        {item.label}
                      </button>
                      <button
                        type="button"
                        aria-label="Toggle Services dropdown"
                        aria-expanded={servicesOpen}
                        aria-haspopup="menu"
                        onClick={() => setServicesOpen((prev) => !prev)}
                        className="cursor-pointer rounded-r-full pr-3 lg:pr-3.5 pl-1 py-[7px] leading-[20px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c6a15b]"
                      >
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 16 16"
                          fill="none"
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            servicesOpen ? 'rotate-180' : ''
                          }`}
                        >
                          <path
                            d="M4 6l4 4 4-4"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>
                    </div>

                    {/* Services Dropdown Menu */}
                    {servicesOpen && (
                      <div
                        role="menu"
                        aria-label="LSDS Services"
                        className="absolute left-0 top-full pt-2 w-[300px] z-50"
                      >
                        <div
                          className="rounded-xl border border-[#c6a15b]/30 p-2 shadow-[0_24px_48px_-12px_rgba(4,10,22,0.55)] backdrop-blur-xl"
                          style={{ backgroundColor: 'var(--bg-glass-strong)' }}
                        >
                          <button
                            role="menuitem"
                            type="button"
                            onClick={() => handleLinkClick('/services')}
                            className="w-full text-left flex items-center justify-between rounded-lg px-3.5 py-2.5 text-[13px] font-semibold text-[#c6a15b] hover:bg-[#c6a15b]/12 transition-colors cursor-pointer"
                          >
                            <span>All Services Overview</span>
                            <span aria-hidden="true">→</span>
                          </button>
                          <div className="my-1.5 h-px bg-[var(--border-subtle)]" />
                          {SERVICE_CATEGORIES.map((cat) => (
                            <button
                              key={cat.slug}
                              role="menuitem"
                              type="button"
                              onClick={() => handleLinkClick(`/services/${cat.slug}`)}
                              className="group w-full text-left flex items-start gap-3 rounded-lg px-3.5 py-2.5 hover:bg-[#c6a15b]/12 transition-colors cursor-pointer"
                            >
                              <img
                                src={cat.icon}
                                alt=""
                                width={18}
                                height={18}
                                className="theme-svg-icon-gold mt-0.5 block w-[18px] h-[18px] shrink-0"
                              />
                              <div className="flex-1 min-w-0">
                                <p className="text-[13px] font-semibold text-[var(--text-primary)] group-hover:text-[#c6a15b] transition-colors">
                                  {cat.title}
                                </p>
                                <p className="text-[11px] leading-[15px] text-[var(--text-muted)] truncate">
                                  {cat.tagline}
                                </p>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <button
                  key={item.path}
                  ref={(el) => {
                    desktopBtnRefs.current[item.path] = el;
                  }}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => handleLinkClick(item.path)}
                  className={`relative z-10 cursor-pointer rounded-full px-3.5 lg:px-4 py-[7px] text-[13px] lg:text-[14px] leading-[20px] whitespace-nowrap transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c6a15b] ${
                    isActive
                      ? `font-semibold text-[#101f3b] ${!pill.ready ? 'bg-[#c6a15b]' : ''}`
                      : 'font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Theme Toggle + CTA */}
          <div className="justify-self-end flex items-center gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-glass)] text-[var(--text-primary)] backdrop-blur-md transition-all duration-200 hover:border-[#c6a15b] hover:text-[#c6a15b] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c6a15b]"
            >
              {theme === 'dark' ? (
                /* Sun icon */
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-[18px] w-[18px]"
                >
                  <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
                  <path
                    d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              ) : (
                /* Moon icon */
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-[18px] w-[18px]"
                >
                  <path
                    d="M21 12.79A9 9 0 1111.21 3a7 7 0 109.79 9.79z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </button>

            <div className="hidden md:block">
              <WebsiteButton
                label="Request a Consultation"
                onClick={() => handleLinkClick('/consultation')}
                className={`w-auto whitespace-nowrap py-[11px] px-[18px] ${
                  isConsultation ? 'ring-2 ring-[#f2c94c] ring-offset-2 ring-offset-[var(--bg-page)]' : ''
                }`}
              />
            </div>

            <div className="md:hidden">
              <WebsiteButton
                label="Consultation"
                onClick={() => handleLinkClick('/consultation')}
                className={`px-3.5 py-[10px] text-[13px] ${
                  isConsultation ? 'ring-2 ring-[#f2c94c]' : ''
                }`}
              />
            </div>
          </div>
        </div>

        {/* Mobile Navigation Row */}
        <div
          ref={mobileDropdownRef}
          className="relative md:hidden border-t border-[var(--border-subtle)] py-2"
        >
          <nav aria-label="Mobile navigation" className="grid grid-cols-4 gap-1 w-full">
            {NAV_ITEMS.map((item) => {
              const isActive = activeNavKey === item.path;
              return (
                <button
                  key={item.path}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => {
                    if (item.hasDropdown) {
                      setServicesOpen((prev) => !prev);
                    } else {
                      handleLinkClick(item.path);
                    }
                  }}
                  className={`inline-flex items-center justify-center gap-1 cursor-pointer rounded-full py-[6px] px-1 text-[11.5px] leading-[17px] transition-colors ${
                    isActive
                      ? 'bg-[#c6a15b] font-semibold text-[#101f3b] shadow-[0_2px_8px_rgba(198,161,91,0.3)]'
                      : 'font-medium text-[var(--text-secondary)]'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.hasDropdown && (
                    <span aria-hidden="true" className="text-[10px]">
                      {servicesOpen ? '▴' : '▾'}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Mobile Services Submenu */}
          {servicesOpen && (
            <div
              role="menu"
              aria-label="Mobile LSDS Services"
              className="mt-2 rounded-xl border border-[#c6a15b]/30 p-2 shadow-xl backdrop-blur-xl"
              style={{ backgroundColor: 'var(--bg-glass-strong)' }}
            >
              <button
                role="menuitem"
                type="button"
                onClick={() => handleLinkClick('/services')}
                className="w-full text-left flex items-center justify-between rounded-lg px-3 py-2 text-[12.5px] font-semibold text-[#c6a15b]"
              >
                <span>All Services Overview</span>
                <span aria-hidden="true">→</span>
              </button>
              <div className="my-1 h-px bg-[var(--border-subtle)]" />
              {SERVICE_CATEGORIES.map((cat) => (
                <button
                  key={cat.slug}
                  role="menuitem"
                  type="button"
                  onClick={() => handleLinkClick(`/services/${cat.slug}`)}
                  className="w-full text-left flex items-center gap-2.5 rounded-lg px-3 py-2 text-[12.5px] font-medium text-[var(--text-primary)] hover:bg-[#c6a15b]/12"
                >
                  <img
                    src={cat.icon}
                    alt=""
                    width={16}
                    height={16}
                    className="theme-svg-icon-gold block w-4 h-4 shrink-0"
                  />
                  <span>{cat.title}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
