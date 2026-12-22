import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { RESTAURANT, getKitchenStatus } from '../data/restaurantData';

const NAV_LINKS = [
  { href: '#tradition', label: 'Tradition' },
  { href: '#speisekarte', label: 'Kombüse' },
  { href: '#mannschaft', label: 'Mannschaft' },
  { href: '#galerie', label: 'Galerie' },
  { href: '#gutscheine', label: 'Gutscheine' },
  { href: '#kontakt', label: 'Kontakt' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const status = getKitchenStatus();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#0F2438]/96 shadow-[0_10px_30px_rgba(9,23,36,0.28)] backdrop-blur-md border-b border-[#D4A866]/20'
          : 'bg-gradient-to-b from-[#091724]/85 via-[#091724]/45 to-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#hafen"
          onClick={() => setMobileOpen(false)}
          className="group flex shrink-0 items-center gap-3 focus:outline-none"
          aria-label="Schmuggler Norderney — Startseite"
        >
          <img
            src="./images/logo-white.png"
            alt="Schmuggler Logo"
            className="h-10 w-auto shrink-0 object-contain transition-transform duration-300 group-hover:scale-105 sm:h-11"
          />
          <div className="flex flex-col">
            <span className="whitespace-nowrap font-serif text-xl font-semibold tracking-wide text-[#FAF8F4] sm:text-2xl leading-none">
              Schmuggler
            </span>
            <span className="mt-1 whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.2em] text-[#D4A866]">
              Norderney · Seit 1973
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-5 xl:gap-7 lg:flex" aria-label="Hauptnavigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative whitespace-nowrap py-1 text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#FAF8F4]/88 transition-colors hover:text-[#D4A866] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#D4A866] after:transition-all hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden shrink-0 items-center gap-3 md:flex">
          <a
            href="#kontakt"
            title={status.detailText}
            className="hidden 2xl:inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-[#FAF8F4]/18 bg-[#FAF8F4]/8 px-3.5 py-1.5 text-xs font-medium text-[#FAF8F4]/90 transition hover:border-[#D4A866]/50"
          >
            <span
              className={`h-2 w-2 shrink-0 rounded-full ${
                status.isOpen ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]' : 'bg-[#D4A866]'
              }`}
            />
            {status.badgeText}
          </a>

          <a
            href={RESTAURANT.phoneHref}
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#B88B4A] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#091724] shadow-sm transition hover:bg-[#D4A866] focus:outline-none focus:ring-2 focus:ring-[#D4A866] focus:ring-offset-2 focus:ring-offset-[#0F2438]"
          >
            <Phone className="h-3.5 w-3.5 shrink-0" />
            <span>{RESTAURANT.phoneDisplay}</span>
          </a>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={RESTAURANT.phoneHref}
            aria-label={`Anrufen unter ${RESTAURANT.phoneDisplay}`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#B88B4A] text-[#091724] md:hidden"
          >
            <Phone className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Menü schließen' : 'Menü öffnen'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#FAF8F4]/20 text-[#FAF8F4] transition hover:border-[#D4A866] hover:text-[#D4A866]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#D4A866]/20 bg-[#0F2438] px-6 pb-8 pt-4 lg:hidden">
          <div className="mb-4 flex items-center gap-2 rounded-lg border border-[#FAF8F4]/12 bg-[#16314A]/70 px-3.5 py-2.5 text-xs text-[#FAF8F4]/90">
            <span
              className={`h-2 w-2 shrink-0 rounded-full ${
                status.isOpen ? 'bg-emerald-400' : 'bg-[#D4A866]'
              }`}
            />
            <span>
              <strong className="font-semibold text-[#FAF8F4]">{status.badgeText}:</strong>{' '}
              {status.detailText}
            </span>
          </div>

          <nav className="flex flex-col divide-y divide-[#FAF8F4]/10" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3.5 font-serif text-2xl font-medium text-[#FAF8F4] transition hover:text-[#D4A866]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-6 flex flex-col gap-3">
            <a
              href={RESTAURANT.phoneHref}
              className="flex items-center justify-center gap-2 rounded-full bg-[#B88B4A] px-5 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-[#091724]"
            >
              <Phone className="h-4 w-4" />
              Tisch reservieren · {RESTAURANT.phoneDisplay}
            </a>
            <p className="text-center text-xs text-[#FAF8F4]/65">
              {RESTAURANT.street}, {RESTAURANT.postalCity}
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
