import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { RESTAURANT } from '../data/restaurantData';

const NAV_LINKS = [
  { href: '#haus', label: 'Das Haus' },
  { href: '#kombuese', label: 'Speisekarte' },
  { href: '#galerie', label: 'Eindrücke' },
  { href: '#mannschaft', label: 'Mannschaft' },
  { href: '#gutscheine', label: 'Gutscheine' },
  { href: '#kontakt', label: 'Kontakt' },
];

function getNorderneyTime(): string {
  return new Intl.DateTimeFormat('de-DE', {
    timeZone: 'Europe/Berlin',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date());
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [islandTime, setIslandTime] = useState(getNorderneyTime);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setIslandTime(getNorderneyTime()), 30_000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const solid = scrolled || mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid
          ? 'border-b border-[#1B1917]/10 bg-[#F6F3EC]/95 text-[#1B1917] backdrop-blur-md'
          : 'bg-gradient-to-b from-[#120F0C]/72 via-[#120F0C]/32 to-transparent text-[#FCFBF7]'
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        {/* Left: Compact brand & live Norderney time */}
        <div className="flex shrink-0 items-center gap-5">
          <a
            href="#hafen"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2.5 focus:outline-none"
          >
            <img
              src={solid ? './images/logo-navy.png' : './images/logo-white.png'}
              alt="Schmuggler"
              className="h-7 w-7 shrink-0 object-contain"
            />
            <span className="wordmark-display text-[22px] font-medium tracking-[0.04em] uppercase leading-none">
              Schmuggler
            </span>
          </a>
          <span
            className={`hidden text-[12px] tracking-[0.02em] xl:inline-block ${
              solid ? 'text-[#1B1917]/50' : 'text-[#F6F3EC]/75'
            }`}
          >
            Norderney · {islandTime} Uhr
          </span>
        </div>

        {/* Center/Right: Quiet uppercase nav like Barr */}
        <div className="hidden items-center gap-8 lg:flex">
          <nav className="flex items-center gap-7" aria-label="Hauptnavigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap text-[12px] font-medium uppercase tracking-[0.13em] transition-opacity hover:opacity-100 ${
                  solid ? 'text-[#1B1917]/75 hover:text-[#10293D]' : 'text-[#F6F3EC]/90'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href={RESTAURANT.phoneHref}
            className={`whitespace-nowrap px-5 py-2.5 text-[11.5px] font-semibold uppercase tracking-[0.14em] transition ${
              solid
                ? 'bg-[#10293D] text-[#F6F3EC] hover:bg-[#9C4A2D]'
                : 'bg-[#F6F3EC] text-[#1B1917] hover:bg-[#ECE7DD]'
            }`}
          >
            Tisch reservieren
          </a>
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-3 lg:hidden">
          <a
            href={RESTAURANT.phoneHref}
            className={`px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] ${
              solid ? 'bg-[#10293D] text-[#F6F3EC]' : 'bg-[#F6F3EC] text-[#1B1917]'
            }`}
          >
            Reservieren
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Menü schließen' : 'Menü öffnen'}
            className="inline-flex h-10 w-10 items-center justify-center"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Full-Height Warm Linen Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-x-0 top-[74px] bottom-0 z-40 flex flex-col justify-between bg-[#F6F3EC] px-6 pb-10 pt-8 text-[#1B1917] lg:hidden">
          <nav className="flex flex-col gap-2" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-[#1B1917]/10 py-3.5 font-serif text-4xl font-light text-[#1B1917] transition hover:text-[#9C4A2D]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="space-y-4 pt-6">
            <a
              href={RESTAURANT.phoneHref}
              className="block w-full bg-[#10293D] py-4 text-center text-xs font-semibold uppercase tracking-[0.16em] text-[#F6F3EC]"
            >
              Anrufen · {RESTAURANT.phoneDisplay}
            </a>
            <p className="text-center text-xs text-[#1B1917]/60">
              {RESTAURANT.street}, {RESTAURANT.postalCity} · {islandTime} Uhr
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
