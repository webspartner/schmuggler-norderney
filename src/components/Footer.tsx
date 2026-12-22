import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { PARTNERS, RESTAURANT } from '../data/restaurantData';

export type LegalModalType = 'impressum' | 'datenschutz' | null;

interface FooterProps {
  onOpenLegal: (type: Exclude<LegalModalType, null>) => void;
}

export function Footer({ onOpenLegal }: FooterProps) {
  return (
    <footer className="border-t border-[#D4A866]/20 bg-[#091724] text-[#FAF8F4]">
      {/* Island Partners Strip */}
      <div className="border-b border-[#FAF8F4]/10 bg-[#0F2438]/75">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
          <div className="text-center sm:text-left">
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D4A866]">
              Freunde &amp; Insel-Partner
            </span>
            <p className="mt-1 font-serif text-xl text-[#FAF8F4]">
              Verbunden mit Norderney
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            {PARTNERS.map((partner) => (
              <a
                key={partner.name}
                href={partner.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 rounded-xl border border-[#FAF8F4]/10 bg-[#FAF8F4]/95 px-4 py-2.5 text-[#0F2438] shadow-sm transition hover:-translate-y-0.5 hover:border-[#D4A866]"
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="h-9 w-auto max-w-[90px] object-contain"
                  loading="lazy"
                />
                <div className="text-left">
                  <div className="flex items-center gap-1 text-xs font-bold text-[#0F2438]">
                    <span>{partner.name}</span>
                    <ExternalLink className="h-3 w-3 opacity-50 group-hover:opacity-100" />
                  </div>
                  <div className="text-[10px] text-[#4C5A68]">{partner.caption}</div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              <img
                src="./images/logo-white.png"
                alt="Schmuggler Norderney"
                className="h-14 w-auto object-contain"
                loading="lazy"
              />
              <div>
                <h3 className="font-serif text-3xl font-semibold text-[#FAF8F4] leading-none">
                  Schmuggler
                </h3>
                <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.2em] text-[#D4A866]">
                  Maritimes Insel-Restaurant · Seit 1973
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#FAF8F4]/70">
              Inh. {RESTAURANT.owner} · Gutbürgerliche Küche und fangfrische Fischspezialitäten in
              der Norderneyer Nordhelmsiedlung — seit {RESTAURANT.yearsActive} Jahren mit Herz und
              Tradition.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D4A866]">
              Navigation
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF8F4]/75">
              {[
                { href: '#hafen', label: 'Hafen' },
                { href: '#tradition', label: 'Tradition seit 1973' },
                { href: '#speisekarte', label: 'Kombüse & Speisekarte' },
                { href: '#mannschaft', label: 'Die Mannschaft' },
                { href: '#galerie', label: 'Galerie' },
                { href: '#gutscheine', label: 'Gutscheine' },
              ].map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="transition hover:text-[#D4A866]">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D4A866]">
              Kontakt &amp; Lage
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-[#FAF8F4]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A866]" />
                <span>
                  {RESTAURANT.fullName}
                  <br />
                  {RESTAURANT.street}, {RESTAURANT.postalCity}
                </span>
              </li>
              <li>
                <a
                  href={RESTAURANT.phoneHref}
                  className="inline-flex items-center gap-2.5 transition hover:text-[#D4A866]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#D4A866]" />
                  <span>{RESTAURANT.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${RESTAURANT.email}`}
                  className="inline-flex items-center gap-2.5 transition hover:text-[#D4A866]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#D4A866]" />
                  <span>{RESTAURANT.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#FAF8F4]/10 pt-8 text-xs text-[#FAF8F4]/55 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {RESTAURANT.fullName} Norderney · Alle Rechte vorbehalten.
          </p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal('impressum')}
              className="uppercase tracking-[0.14em] transition hover:text-[#D4A866] cursor-pointer"
            >
              Impressum
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('datenschutz')}
              className="uppercase tracking-[0.14em] transition hover:text-[#D4A866] cursor-pointer"
            >
              Datenschutzerklärung
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
