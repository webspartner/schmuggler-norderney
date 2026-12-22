import { ArrowUpRight } from 'lucide-react';
import { PARTNERS, RESTAURANT } from '../data/restaurantData';

export type LegalModalType = 'impressum' | 'datenschutz' | null;

interface FooterProps {
  onOpenLegal: (type: Exclude<LegalModalType, null>) => void;
}

export function Footer({ onOpenLegal }: FooterProps) {
  return (
    <footer className="bg-[#0B1319] text-[#FAFAF8]">
      <div className="mx-auto max-w-[1380px] px-5 py-16 sm:px-8 lg:px-12">
        <div className="grid gap-10 border-b border-[#FAFAF8]/12 pb-12 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <img
                src="./images/logo-white.png"
                alt="Schmuggler Norderney"
                className="h-10 w-auto object-contain"
                loading="lazy"
              />
              <span className="font-serif text-3xl leading-none text-[#FAFAF8]">
                Schmuggler
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#FAFAF8]/58">
              {RESTAURANT.fullName} · Inh. {RESTAURANT.owner}
              <br />
              {RESTAURANT.street}, {RESTAURANT.postalCity}
              <br />
              Tel. {RESTAURANT.phoneDisplay}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <span className="font-mono-meta text-[#FAFAF8]/40">Seiten</span>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAFAF8]/75">
              {[
                { href: '#haus', label: 'Das Haus' },
                { href: '#kombuese', label: 'Speisekarte' },
                { href: '#mannschaft', label: 'Die Mannschaft' },
                { href: '#galerie', label: 'Galerie' },
                { href: '#gutscheine', label: 'Gutscheine' },
                { href: '#kontakt', label: 'Kontakt & Zeiten' },
              ].map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="transition hover:text-[#FAFAF8]">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Clean Typographic Partner Links */}
          <div className="md:col-span-4">
            <span className="font-mono-meta text-[#FAFAF8]/40">Insel-Partner</span>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAFAF8]/75">
              {PARTNERS.map((partner) => (
                <li key={partner.name}>
                  <a
                    href={partner.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 transition hover:text-[#FAFAF8]"
                  >
                    <span>{partner.name}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#FAFAF8]/40 transition group-hover:text-[#FAFAF8]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-[#FAFAF8]/45 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {RESTAURANT.fullName} Norderney</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal('impressum')}
              className="transition hover:text-[#FAFAF8] cursor-pointer"
            >
              Impressum
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('datenschutz')}
              className="transition hover:text-[#FAFAF8] cursor-pointer"
            >
              Datenschutz
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
