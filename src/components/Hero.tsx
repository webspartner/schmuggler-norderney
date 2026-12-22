import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { RESTAURANT, getKitchenStatus } from '../data/restaurantData';

export function Hero() {
  const status = getKitchenStatus();

  return (
    <section id="hafen" className="bg-[#FAFAF8] pt-8 pb-16 sm:pt-12 sm:pb-24">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Top Metadata Hairline */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0B1319]/10 pb-4">
          <span className="font-mono-meta text-[#0B1319]/60">
            Birkenweg 24 · Nordhelmsiedlung · Norderney
          </span>
          <div className="flex items-center gap-2">
            <span
              className={`h-2 w-2 rounded-full ${
                status.isOpen ? 'bg-emerald-600' : 'bg-[#143B5C]'
              }`}
            />
            <span className="font-mono-meta text-[#0B1319]/75">{status.badgeText}</span>
          </div>
        </div>

        {/* Monumental Editorial Header */}
        <div className="mt-8 grid items-end gap-8 lg:mt-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h1 className="font-serif text-[3.25rem] leading-[0.98] tracking-[-0.025em] text-[#0B1319] sm:text-7xl lg:text-[5.5rem]">
              Inselküche mit Haltung.
              <br />
              <span className="text-[#143B5C]">Seit 1973</span> auf Norderney.
            </h1>
          </div>

          <div className="flex flex-col justify-between gap-6 lg:col-span-4 lg:pb-2">
            <p className="text-[15px] leading-relaxed text-[#0B1319]/70">
              Fangfrische Kutterscholle, klassische Fischpfanne, ehrliche Steaks und echte
              Norderneyer Gemütlichkeit — seit über fünfzig Jahren im Birkenweg.
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <a
                href="#kombuese"
                className="group inline-flex items-center gap-1.5 border-b border-[#0B1319] pb-1 text-sm font-medium text-[#0B1319] transition hover:border-[#143B5C] hover:text-[#143B5C]"
              >
                <span>Speisekarte ansehen</span>
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
              <a
                href={RESTAURANT.phoneHref}
                className="group inline-flex items-center gap-1.5 border-b border-transparent pb-1 text-sm font-medium text-[#0B1319]/65 transition hover:border-[#0B1319]/40 hover:text-[#0B1319]"
              >
                <span>{RESTAURANT.phoneDisplay}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Unobstructed Bright Architectural Hero Photography */}
        <div className="mt-10 overflow-hidden bg-[#EAE8E3] sm:mt-12">
          <img
            src="./images/interior-hall.jpg"
            alt="Sonnendurchfluteter Gastraum des Restaurants Schmuggler auf Norderney"
            className="aspect-[16/10] w-full object-cover object-center sm:aspect-[21/10]"
          />
        </div>

        {/* Clean Architectural Key Facts Bar */}
        <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#0B1319]/10 pt-5 sm:grid-cols-3 sm:gap-8">
          <div className="flex items-baseline justify-between sm:block">
            <span className="font-mono-meta text-[#0B1319]/50">Küchenzeiten</span>
            <p className="mt-1 text-sm font-medium text-[#0B1319]">
              11:30–13:30 &amp; 17:00–21:00 Uhr
            </p>
          </div>
          <div className="flex items-baseline justify-between sm:block">
            <span className="font-mono-meta text-[#0B1319]/50">Standort</span>
            <p className="mt-1 text-sm font-medium text-[#0B1319]">
              {RESTAURANT.street}, {RESTAURANT.postalCity}
            </p>
          </div>
          <div className="flex items-baseline justify-between sm:block">
            <span className="font-mono-meta text-[#0B1319]/50">Tisch &amp; Abholung</span>
            <a
              href={RESTAURANT.phoneHref}
              className="mt-1 block text-sm font-medium text-[#0B1319] underline decoration-[#0B1319]/25 underline-offset-4 hover:decoration-[#0B1319]"
            >
              {RESTAURANT.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
