import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { RESTAURANT } from '../data/restaurantData';

const NAV_LINKS = [
  { href: '#haus', label: 'Haus' },
  { href: '#kombuese', label: 'Kombüse' },
  { href: '#mannschaft', label: 'Mannschaft' },
  { href: '#galerie', label: 'Galerie' },
  { href: '#kontakt', label: 'Kontakt' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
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
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'border-b border-[#0B1319]/10 bg-[#FAFAF8]/95 backdrop-blur-md'
          : 'border-b border-[#0B1319]/8 bg-[#FAFAF8]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-6 px-5 sm:h-[72px] sm:px-8 lg:px-12">
        {/* Brand */}
        <a
          href="#hafen"
          onClick={() => setMobileOpen(false)}
          className="flex shrink-0 items-center gap-3 focus:outline-none"
        >
          <img
            src="./images/logo-navy.png"
            alt="Schmuggler"
            className="h-8 w-8 shrink-0 object-contain"
          />
          <span className="whitespace-nowrap font-serif text-[26px] leading-none tracking-[-0.01em] text-[#0B1319]">
            Schmuggler
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Hauptnavigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-[13px] font-medium text-[#0B1319]/70 transition-colors hover:text-[#0B1319]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right CTA */}
        <div className="hidden shrink-0 items-center gap-5 md:flex">
          <a
            href={RESTAURANT.phoneHref}
            className="group inline-flex items-center gap-1.5 whitespace-nowrap border border-[#0B1319] bg-[#0B1319] px-4 py-2 text-[12px] font-medium tracking-[0.02em] text-[#FAFAF8] transition hover:bg-transparent hover:text-[#0B1319]"
          >
            <span>Reservieren · {RESTAURANT.phoneDisplay}</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Mobile trigger */}
        <div className="flex items-center gap-3 md:hidden">
          <a
            href={RESTAURANT.phoneHref}
            className="border border-[#0B1319] px-3 py-1.5 text-xs font-medium text-[#0B1319]"
          >
            Anrufen
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Menü schließen' : 'Menü öffnen'}
            className="inline-flex h-9 w-9 items-center justify-center text-[#0B1319]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Clean Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-x-0 top-16 bottom-0 z-40 flex flex-col justify-between bg-[#FAFAF8] px-6 pb-10 pt-6 md:hidden">
          <nav className="flex flex-col divide-y divide-[#0B1319]/10" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-4 font-serif text-4xl text-[#0B1319] transition hover:text-[#143B5C]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="space-y-4 border-t border-[#0B1319]/10 pt-6">
            <a
              href={RESTAURANT.phoneHref}
              className="flex w-full items-center justify-center gap-2 bg-[#0B1319] py-3.5 text-sm font-medium text-[#FAFAF8]"
            >
              <span>Tisch reservieren · {RESTAURANT.phoneDisplay}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <p className="font-mono-meta text-center text-[#0B1319]/55">
              {RESTAURANT.street} · {RESTAURANT.postalCity}
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
