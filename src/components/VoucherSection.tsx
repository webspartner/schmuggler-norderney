import { useState } from 'react';
import { ExternalLink, Gift, Phone } from 'lucide-react';
import { RESTAURANT } from '../data/restaurantData';

const AMOUNTS = [20, 30, 50, 75, 100];

export function VoucherSection() {
  const [selectedAmount, setSelectedAmount] = useState<number>(50);

  return (
    <section
      id="gutscheine"
      className="chart-grid relative overflow-hidden bg-[#0F2438] py-24 text-[#FAF8F4] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Copy & Amount Selector */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#D4A866]">
              <Gift className="h-3.5 w-3.5" />
              <span>Schmuggler Gutscheine</span>
            </div>

            <h2 className="mt-3 font-serif text-4xl font-semibold leading-tight text-[#FAF8F4] sm:text-5xl">
              Ein Stück Norderney{' '}
              <span className="italic font-normal text-[#E7C996]">zum Verschenken</span>
            </h2>

            <p className="mt-5 text-sm leading-relaxed text-[#FAF8F4]/80 sm:text-base">
              Ob zum Geburtstag, zu Weihnachten oder als liebevolle Vorfreude auf den nächsten
              Inselurlaub: Unsere Wertgutscheine von <strong className="text-[#FAF8F4]">10 € bis 100 €</strong>{' '}
              können Sie bequem online bestellen oder direkt bei uns im Birkenweg abholen.
            </p>

            {/* Interactive Value Picker */}
            <div className="mt-8">
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D4A866]">
                Wunschbetrag Vorschau wählen
              </span>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {AMOUNTS.map((amount) => (
                  <button
                    key={amount}
                    type="button"
                    onClick={() => setSelectedAmount(amount)}
                    className={`rounded-full px-5 py-2 text-sm font-semibold transition cursor-pointer ${
                      selectedAmount === amount
                        ? 'bg-[#B88B4A] text-[#091724] shadow-[0_8px_20px_rgba(184,139,74,0.35)]'
                        : 'border border-[#FAF8F4]/20 bg-[#16314A]/70 text-[#FAF8F4]/85 hover:border-[#D4A866]'
                    }`}
                  >
                    {amount} €
                  </button>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href={RESTAURANT.voucherShopUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#B88B4A] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#091724] transition hover:bg-[#D4A866]"
              >
                <span>Gutschein online bestellen</span>
                <ExternalLink className="h-4 w-4" />
              </a>

              <a
                href={RESTAURANT.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-[#FAF8F4]/25 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F4] transition hover:border-[#D4A866] hover:text-[#E7C996]"
              >
                <Phone className="h-3.5 w-3.5 text-[#D4A866]" />
                <span>Vor Ort abholen</span>
              </a>
            </div>
          </div>

          {/* Bespoke Visual Voucher Preview Card */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-xl">
              {/* Subtle brass glow */}
              <div className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-tr from-[#B88B4A]/25 via-transparent to-[#D4A866]/20 blur-xl" />

              <div className="relative overflow-hidden rounded-2xl border border-[#D4A866]/45 bg-gradient-to-br from-[#16314A] via-[#0F2438] to-[#091724] p-7 shadow-[0_25px_65px_rgba(0,0,0,0.45)] sm:p-9">
                {/* Inner decorative hairline frame */}
                <div className="rounded-xl border border-[#D4A866]/30 p-6 sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#D4A866]">
                        Geschenkgutschein
                      </span>
                      <h3 className="mt-1 font-serif text-3xl font-semibold text-[#FAF8F4] sm:text-4xl">
                        Restaurant Schmuggler
                      </h3>
                      <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#FAF8F4]/60">
                        Norderney · Seit 1973
                      </p>
                    </div>
                    <img
                      src="./images/logo-white.png"
                      alt="Schmuggler Emblem"
                      className="h-14 w-auto object-contain opacity-90 sm:h-16"
                      loading="lazy"
                    />
                  </div>

                  <div className="my-8 flex items-baseline justify-between border-y border-[#D4A866]/25 py-5">
                    <span className="font-serif text-lg italic text-[#FAF8F4]/75">
                      Genusswert
                    </span>
                    <span className="font-serif text-5xl font-semibold text-[#E7C996] sm:text-6xl">
                      {selectedAmount},00 €
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#FAF8F4]/70">
                    <span>
                      {RESTAURANT.street} · {RESTAURANT.postalCity}
                    </span>
                    <span className="font-medium text-[#D4A866]">
                      Tel. {RESTAURANT.phoneDisplay}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
