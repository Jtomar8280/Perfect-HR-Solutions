import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, MessageCircle, X, ArrowRight } from 'lucide-react';
import Logo from './Logo';
import { Button, Container } from './ui';
import { COMPANY_INFO, NAV_ITEMS } from '../data/company';

export default function Navbar() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  const [isScrolled, setIsScrolled] = useState(false);
  const [openPath, setOpenPath] = useState(null);
  const mobileOpen = openPath === pathname;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpenPath(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const useTransparentHeader = isHome && !isScrolled && !mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-150 ${
        mobileOpen
          ? 'border-b border-brand-border bg-white shadow-nav'
          : useTransparentHeader
            ? 'nav-bar-transparent'
            : 'nav-bar-scrolled'
      }`}
    >
      <Container>
        <div className="flex h-20 items-center justify-between gap-4">
          <Logo
            variant={useTransparentHeader ? 'light' : 'default'}
            size="sm"
            showTagline={false}
          />

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 lg:flex xl:gap-2"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => {
                  const base =
                    'nav-link rounded-md px-2.5 py-2 text-[13.5px] xl:px-3 xl:text-sm whitespace-nowrap';
                  if (useTransparentHeader) {
                    return `${base} ${
                      isActive
                        ? 'text-brand-gold'
                        : 'text-white/90 hover:text-brand-gold'
                    }`;
                  }
                  return `${base} ${
                    isActive
                      ? 'bg-brand-light text-brand-navy'
                      : 'text-brand-ink/80 hover:bg-brand-light/70 hover:text-brand-navy'
                  }`;
                }}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-2.5 lg:flex">
            <a
              href={COMPANY_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with PERFECT HR SOLUTION on WhatsApp"
              title="WhatsApp"
              className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors ${
                useTransparentHeader
                  ? 'border-white/25 bg-white/10 text-white hover:border-brand-gold hover:text-brand-gold'
                  : 'border-brand-border bg-white text-brand-navy hover:border-brand-navy hover:bg-brand-light'
              }`}
            >
              <MessageCircle className="h-4.5 w-4.5" aria-hidden="true" />
            </a>

            <Button
              to="/contact"
              variant={useTransparentHeader ? 'gold' : 'primary'}
              size="sm"
              iconRight={ArrowRight}
            >
              Get in Touch
            </Button>
          </div>

          <button
            type="button"
            onClick={() =>
              setOpenPath((prev) => (prev === pathname ? null : pathname))
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors lg:hidden ${
              useTransparentHeader
                ? 'border-white/30 bg-white/10 text-white hover:bg-white/20'
                : 'border-brand-border bg-white text-brand-navy hover:bg-brand-light'
            }`}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-brand-border bg-white shadow-lg lg:hidden"
          >
            <Container className="py-4">
              <nav aria-label="Mobile Navigation" className="flex flex-col gap-0.5">
                {NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setOpenPath(null)}
                    className={({ isActive }) =>
                      `rounded-lg px-3.5 py-2 font-heading text-sm font-semibold transition-colors ${
                        isActive
                          ? 'bg-brand-light text-brand-navy'
                          : 'text-brand-ink hover:bg-brand-light/70 hover:text-brand-navy'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>

              <div className="mt-3 flex flex-col gap-2 border-t border-brand-border pt-3 sm:flex-row">
                <Button
                  to="/contact"
                  variant="primary"
                  size="md"
                  iconRight={ArrowRight}
                  className="w-full justify-center"
                >
                  Get in Touch
                </Button>
                <Button
                  href={COMPANY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  size="md"
                  icon={MessageCircle}
                  className="w-full justify-center"
                >
                  WhatsApp Us
                </Button>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
