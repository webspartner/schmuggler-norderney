import { ArrowUpRight } from 'lucide-react';
import { PARTNERS, RESTAURANT } from '../data/restaurantData';

export type LegalModalType = 'impressum' | 'datenschutz' | null;

interface FooterProps {
  onOpenLegal: (type: Exclude<LegalModalType, null>) => void;
}

export function Footer({ onOpenLegal }: FooterProps) {
  return (
    <footer className="bg-[#15120F] text-[#F6F3EC]">
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:px-12">
        <div className="grid gap-10 border-b border-[#F6F3EC]/12 pb-12 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <img
                src="./images/logo-white.png"
                alt="Schmuggler Norderney"
                className="h-9 w-auto object-contain"
                loading="lazy"
              />
              <span className="wordmark-display text-2xl font-medium uppercase tracking-[0.05em] text-[#F6F3EC]">
                Schmuggler
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#F6F3EC]/62">
              {RESTAURANT.fullName} · Inh. {RESTAURANT.owner}
              <br />
              {RESTAURANT.street}, {RESTAURANT.postalCity}
              <br />
              Tel. {RESTAURANT.phoneDisplay}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h4 className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#F6F3EC]/45">
              Navigation
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F6F3EC]/78">
              {[
                { href: '#haus', label: 'Das Haus' },
                { href: '#kombuese', label: 'Speisekarte' },
                { href: '#galerie', label: 'Eindrücke' },
                { href: '#mannschaft', label: 'Die Mannschaft' },
                { href: '#gutscheine', label: 'Gutscheine' },
                { href: '#kontakt', label: 'Kontakt & Zeiten' },
              ].map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="transition hover:text-white">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Partners */}
          <div className="md:col-span-4">
            <h4 className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#F6F3EC]/45">
              Insel-Partner
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F6F3EC]/78">
              {PARTNERS.map((partner) => (
                <li key={partner.name}>
                  <a
                    href={partner.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 transition hover:text-white"
                  >
                    <span>{partner.name}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#F6F3EC]/40 transition group-hover:text-white" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-[#F6F3EC]/48 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {RESTAURANT.fullName} Norderney · Seit 1973
          </p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal('impressum')}
              className="transition hover:text-[#F6F3EC] cursor-pointer"
            >
              Impressum
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('datenschutz')}
              className="transition hover:text-[#F6F3EC] cursor-pointer"
            >
              Datenschutz
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
