import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { RESTAURANT, getKitchenStatus } from '../data/restaurantData';

export function ContactSection() {
  const status = getKitchenStatus();
  const [mapLoaded, setMapLoaded] = useState(false);

  return (
    <section id="kontakt" className="border-t border-[#0B1319]/10 bg-[#F2F1ED] py-20 sm:py-28">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Direct Reservation + Clean Hours Ledger */}
          <div className="lg:col-span-6">
            <span className="font-mono-meta text-[#0B1319]/50">07 / Besuch &amp; Reservierung</span>

            <h2 className="mt-3 font-serif text-5xl leading-[1.0] tracking-[-0.02em] text-[#0B1319] sm:text-6xl">
              Tisch reservieren
            </h2>

            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#0B1319]/68">
              Tischreservierungen und Bestellungen zur Abholung nehmen wir am liebsten direkt
              telefonisch entgegen.
            </p>

            {/* Direct Large Editorial Phone Number */}
            <div className="mt-7">
              <a
                href={RESTAURANT.phoneHref}
                className="group inline-flex items-baseline gap-3 font-serif text-5xl tracking-[-0.02em] text-[#143B5C] transition hover:text-[#0B1319] sm:text-6xl"
              >
                <span>{RESTAURANT.phoneDisplay}</span>
                <ArrowUpRight className="h-7 w-7 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
              <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm text-[#0B1319]/65">
                <a
                  href={`mailto:${RESTAURANT.email}`}
                  className="underline decoration-[#0B1319]/25 underline-offset-4 hover:text-[#0B1319] hover:decoration-[#0B1319]"
                >
                  {RESTAURANT.email}
                </a>
                <span>
                  {RESTAURANT.street}, {RESTAURANT.postalCity}
                </span>
              </div>
            </div>

            {/* Razor-Sharp Kitchen Hours Ledger */}
            <div className="mt-12 border-t border-[#0B1319]/15 pt-6">
              <div className="flex items-center justify-between gap-4 pb-4">
                <span className="font-mono-meta text-[#0B1319]/50">Küchenzeiten</span>
                <span className="inline-flex items-center gap-2 font-mono-meta text-[#0B1319]">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      status.isOpen ? 'bg-emerald-600' : 'bg-[#143B5C]'
                    }`}
                  />
                  {status.badgeText}
                </span>
              </div>

              <dl className="divide-y divide-[#0B1319]/10 text-sm">
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-[#0B1319]/65">Mittagsküche</dt>
                  <dd className="font-medium text-[#0B1319]">11:30 – 13:30 Uhr</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-[#0B1319]/65">Abendküche</dt>
                  <dd className="font-medium text-[#0B1319]">17:00 – 21:00 Uhr</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-[#0B1319]/65">Regulärer Ruhetag</dt>
                  <dd className="font-medium text-[#0B1319]">Mittwoch</dd>
                </div>
                <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-baseline">
                  <dt className="text-[#0B1319]/65">Bis 23. Dezember 2026</dt>
                  <dd className="font-medium text-[#0B1319]">Do–Mo · Di &amp; Mi Ruhetag</dd>
                </div>
                <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-baseline">
                  <dt className="text-[#0B1319]/65">Weihnachten &amp; Jahreswechsel</dt>
                  <dd className="font-medium text-[#0B1319]">
                    24. &amp; 25.12. zu · 26.12.–06.01. täglich
                  </dd>
                </div>
                <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-baseline">
                  <dt className="text-[#0B1319]/65">Betriebsruhe</dt>
                  <dd className="font-medium text-[#0B1319]">10. Januar – 10. Februar</dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Right: Clean Privacy-First Map */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div className="flex items-baseline justify-between gap-4 pb-3">
              <span className="font-mono-meta text-[#0B1319]/50">
                Anfahrt · {RESTAURANT.coordinates}
              </span>
              <a
                href={RESTAURANT.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#0B1319] underline decoration-[#0B1319]/30 underline-offset-4 hover:decoration-[#0B1319]"
              >
                <span>Google Maps öffnen</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="relative min-h-[420px] flex-1 overflow-hidden border border-[#0B1319]/12 bg-[#0B1319]">
              {mapLoaded ? (
                <iframe
                  title="Standort Restaurant Schmuggler, Birkenweg 24, Norderney"
                  src={RESTAURANT.googleMapsEmbedUrl}
                  className="h-full min-h-[420px] w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              ) : (
                <div className="relative flex h-full min-h-[420px] flex-col items-center justify-center p-8 text-center text-[#FAFAF8]">
                  <img
                    src="./images/terrace.jpg"
                    alt="Restaurant Schmuggler Birkenweg 24"
                    className="absolute inset-0 h-full w-full object-cover opacity-30"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-[#0B1319]/70" />

                  <div className="relative z-10 max-w-sm">
                    <img
                      src="./images/norderney-silhouette.png"
                      alt="Norderney"
                      className="mx-auto mb-5 h-8 w-auto opacity-85"
                      loading="lazy"
                    />
                    <p className="font-serif text-3xl text-[#FAFAF8]">
                      Birkenweg 24 · Norderney
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#FAFAF8]/65">
                      Erst mit Ihrem Klick wird die interaktive Google-Maps-Karte geladen.
                    </p>
                    <button
                      type="button"
                      onClick={() => setMapLoaded(true)}
                      className="mt-6 border border-[#FAFAF8] bg-[#FAFAF8] px-6 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-[#0B1319] transition hover:bg-transparent hover:text-[#FAFAF8] cursor-pointer"
                    >
                      Karte laden
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
