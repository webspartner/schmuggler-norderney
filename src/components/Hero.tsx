import { Anchor, ArrowDown, Clock, MapPin, Phone, UtensilsCrossed } from 'lucide-react';
import { RESTAURANT, getKitchenStatus } from '../data/restaurantData';

export function Hero() {
  const status = getKitchenStatus();

  return (
    <section
      id="hafen"
      className="relative flex min-h-[92vh] flex-col justify-between overflow-hidden bg-[#091724] text-[#FAF8F4]"
    >
      {/* Full-bleed authentic dining room photography */}
      <div className="absolute inset-0">
        <img
          src="./images/hero-main.jpg"
          alt="Sonnendurchfluteter maritimer Gastraum im Restaurant Schmuggler auf Norderney"
          className="h-full w-full object-cover object-center scale-[1.02]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#091724]/92 via-[#0F2438]/76 to-[#091724]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#091724] via-transparent to-[#091724]/55" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 pb-10 pt-28 sm:px-6 sm:pb-12 sm:pt-32 lg:px-8 lg:pt-36">
        <div className="max-w-3xl animate-fade-up">
          {/* Heritage eyebrow */}
          <div className="mb-5 inline-flex max-w-full flex-wrap items-center gap-2.5 rounded-full border border-[#D4A866]/35 bg-[#091724]/60 px-3.5 py-1.5 backdrop-blur-sm sm:mb-6 sm:gap-3 sm:px-4">
            <Anchor className="h-3.5 w-3.5 shrink-0 text-[#D4A866]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D4A866] sm:text-[11px] sm:tracking-[0.22em]">
              Maritimes Insel-Restaurant · Seit {RESTAURANT.foundedYear}
            </span>
            <span className="hidden h-3 w-px bg-[#FAF8F4]/25 sm:inline-block" />
            <span className="hidden text-[11px] font-medium tracking-wider text-[#FAF8F4]/80 sm:inline-block">
              {RESTAURANT.yearsActive} Jahre Tradition
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-serif text-[2.45rem] font-semibold leading-[1.06] tracking-tight text-[#FAF8F4] sm:text-6xl lg:text-7xl">
            Frische Nordsee-Küche{' '}
            <span className="italic font-normal text-[#E7C996]">&amp; friesische Gastlichkeit</span>{' '}
            auf Norderney.
          </h1>

          {/* Lead */}
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[#FAF8F4]/85 sm:mt-6 sm:text-lg">
            Willkommen im <strong className="font-semibold text-[#FAF8F4]">Schmuggler</strong> in der
            Norderneyer Nordhelmsiedlung. Seit über einem halben Jahrhundert verbinden wir fangfrische
            Fischspezialitäten, klassische Kutterscholle und ehrliche gutbürgerliche Küche mit echter
            Insel-Gemütlichkeit.
          </p>

          {/* Primary Actions */}
          <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <a
              href={RESTAURANT.phoneHref}
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#B88B4A] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#091724] shadow-[0_12px_30px_rgba(184,139,74,0.32)] transition hover:bg-[#D4A866] sm:px-7 sm:text-sm"
            >
              <Phone className="h-4 w-4 shrink-0 transition-transform group-hover:-rotate-12" />
              <span>Tisch reservieren · {RESTAURANT.phoneDisplay}</span>
            </a>

            <a
              href="#speisekarte"
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#FAF8F4]/35 bg-[#FAF8F4]/8 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF8F4] backdrop-blur-sm transition hover:border-[#D4A866] hover:bg-[#FAF8F4]/15 sm:px-7 sm:text-sm"
            >
              <UtensilsCrossed className="h-4 w-4 shrink-0 text-[#D4A866]" />
              <span>Zur Speisekarte</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Maritime Quick-Info Strip */}
      <div className="relative z-10 border-t border-[#FAF8F4]/12 bg-[#091724]/82 backdrop-blur-md">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-[#FAF8F4]/10 px-4 sm:px-6 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-8">
          <div className="flex items-center gap-3.5 py-4 md:pr-6">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4A866]/30 bg-[#16314A]/60 text-[#D4A866]">
              <Clock className="h-4 w-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D4A866]">
                  Küchenzeiten
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                    status.isOpen
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : 'bg-[#D4A866]/20 text-[#E7C996]'
                  }`}
                >
                  {status.badgeText}
                </span>
              </div>
              <p className="mt-0.5 text-sm text-[#FAF8F4]/90">
                11:30–13:30 Uhr &amp; 17:00–21:00 Uhr
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 py-4 md:px-6">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4A866]/30 bg-[#16314A]/60 text-[#D4A866]">
              <MapPin className="h-4 w-4" />
            </div>
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D4A866]">
                Liegeplatz
              </span>
              <p className="mt-0.5 text-sm text-[#FAF8F4]/90">
                {RESTAURANT.street}, {RESTAURANT.postalCity}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3.5 py-4 md:pl-6">
            <div className="flex items-center gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4A866]/30 bg-[#16314A]/60 text-[#D4A866]">
                <Phone className="h-4 w-4" />
              </div>
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D4A866]">
                  Reservierung &amp; Abholung
                </span>
                <a
                  href={RESTAURANT.phoneHref}
                  className="mt-0.5 block text-sm font-medium text-[#FAF8F4] hover:text-[#D4A866]"
                >
                  {RESTAURANT.phoneDisplay}
                </a>
              </div>
            </div>

            <a
              href="#tradition"
              aria-label="Weiter nach unten scrollen"
              className="hidden h-9 w-9 items-center justify-center rounded-full border border-[#FAF8F4]/20 text-[#FAF8F4]/70 transition hover:border-[#D4A866] hover:text-[#D4A866] lg:inline-flex"
            >
              <ArrowDown className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
