import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { RESTAURANT, getKitchenStatus } from '../data/restaurantData';

export function ContactSection() {
  const status = getKitchenStatus();
  const [mapLoaded, setMapLoaded] = useState(false);

  return (
    <section id="kontakt" className="paper-grain bg-[#ECE7DD] py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Direct Hospitality Info & Kitchen Schedule */}
          <div className="lg:col-span-6">
            <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-[#9C4A2D]">
              Besuch &amp; Reservierung
            </p>
            <h2 className="mt-2 font-serif text-5xl font-light leading-[1.02] tracking-[-0.02em] text-[#1B1917] sm:text-6xl">
              Wir halten Ihren Tisch frei.
            </h2>

            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#1B1917]/72">
              Für Tischreservierungen und Abholbestellungen erreichen Sie uns am schnellsten direkt
              am Telefon.
            </p>

            {/* Monumental Warm Serif Phone CTA */}
            <div className="mt-7">
              <a
                href={RESTAURANT.phoneHref}
                className="group inline-flex items-baseline gap-3 font-serif text-5xl font-light tracking-[-0.015em] text-[#10293D] transition hover:text-[#9C4A2D] sm:text-6xl"
              >
                <span>{RESTAURANT.phoneDisplay}</span>
                <ArrowUpRight className="h-7 w-7 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>

              <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm text-[#1B1917]/68">
                <a
                  href={`mailto:${RESTAURANT.email}`}
                  className="underline decoration-[#1B1917]/25 underline-offset-4 hover:text-[#1B1917] hover:decoration-[#1B1917]"
                >
                  {RESTAURANT.email}
                </a>
                <span>
                  {RESTAURANT.street}, {RESTAURANT.postalCity}
                </span>
              </div>
            </div>

            {/* Clean Opening Hours Schedule */}
            <div className="mt-12 border-t border-[#1B1917]/15 pt-6">
              <div className="flex items-center justify-between gap-4 pb-4">
                <h3 className="font-serif text-2xl font-normal text-[#1B1917]">Küchenzeiten</h3>
                <span className="inline-flex items-center gap-2 text-xs font-medium text-[#1B1917]/75">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      status.isOpen ? 'bg-emerald-600' : 'bg-[#9C4A2D]'
                    }`}
                  />
                  {status.badgeText}
                </span>
              </div>

              <dl className="divide-y divide-[#1B1917]/10 text-[14.5px]">
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-[#1B1917]/65">Mittagsküche</dt>
                  <dd className="font-medium text-[#1B1917]">11:30 – 13:30 Uhr</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-[#1B1917]/65">Abendküche</dt>
                  <dd className="font-medium text-[#1B1917]">17:00 – 21:00 Uhr</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-[#1B1917]/65">Regulärer Ruhetag</dt>
                  <dd className="font-medium text-[#1B1917]">Mittwoch</dd>
                </div>
                <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-baseline">
                  <dt className="text-[#1B1917]/65">Bis 23. Dezember 2026</dt>
                  <dd className="font-medium text-[#1B1917]">Do–Mo · Di &amp; Mi Ruhetag</dd>
                </div>
                <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-baseline">
                  <dt className="text-[#1B1917]/65">Weihnachten &amp; Jahreswechsel</dt>
                  <dd className="font-medium text-[#1B1917]">
                    24. &amp; 25.12. zu · 26.12.–06.01. täglich
                  </dd>
                </div>
                <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-baseline">
                  <dt className="text-[#1B1917]/65">Betriebsruhe</dt>
                  <dd className="font-medium text-[#1B1917]">10. Januar – 10. Februar</dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Right: Warm Coastal 2-Click DSGVO Map */}
          <div className="flex flex-col lg:col-span-6">
            <div className="flex items-baseline justify-between gap-4 pb-3">
              <span className="text-xs font-medium uppercase tracking-[0.14em] text-[#1B1917]/55">
                Nordhelmsiedlung · Birkenweg 24
              </span>
              <a
                href={RESTAURANT.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#10293D] underline decoration-[#10293D]/35 underline-offset-4 hover:decoration-[#10293D]"
              >
                <span>Route in Google Maps</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="relative min-h-[440px] flex-1 overflow-hidden bg-[#10293D]">
              {mapLoaded ? (
                <iframe
                  title="Standort Restaurant Schmuggler, Birkenweg 24, Norderney"
                  src={RESTAURANT.googleMapsEmbedUrl}
                  className="h-full min-h-[440px] w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              ) : (
                <div className="relative flex h-full min-h-[440px] flex-col items-center justify-center p-8 text-center text-[#F6F3EC]">
                  <img
                    src="./images/terrace.jpg"
                    alt="Terrasse Restaurant Schmuggler Norderney"
                    className="absolute inset-0 h-full w-full object-cover opacity-35"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-[#10293D]/68" />

                  <div className="relative z-10 max-w-sm">
                    <img
                      src="./images/norderney-silhouette.png"
                      alt="Norderney"
                      className="mx-auto mb-5 h-9 w-auto opacity-90"
                      loading="lazy"
                    />
                    <p className="font-serif text-3xl font-light text-[#F6F3EC]">
                      Birkenweg 24, Norderney
                    </p>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#F6F3EC]/75">
                      Aus Datenschutzgründen laden wir Google Maps erst nach Ihrem Klick.
                    </p>
                    <button
                      type="button"
                      onClick={() => setMapLoaded(true)}
                      className="mt-6 bg-[#F6F3EC] px-6 py-3 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#1B1917] transition hover:bg-[#9C4A2D] hover:text-[#F6F3EC] cursor-pointer"
                    >
                      Interaktive Karte laden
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
