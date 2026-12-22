import { ArrowUpRight } from 'lucide-react';
import { RESTAURANT } from '../data/restaurantData';

export function VoucherSection() {
  return (
    <section id="gutscheine" className="border-t border-[#0B1319]/10 bg-[#FAFAF8] py-20 sm:py-24">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Atmospheric Dining Photo */}
          <div className="lg:col-span-6">
            <figure>
              <div className="overflow-hidden bg-[#EAE8E3]">
                <img
                  src="./images/interior-napkin-detail.jpg"
                  alt="Liebevoll gedeckter Tisch im Restaurant Schmuggler auf Norderney"
                  className="aspect-[3/2] w-full object-cover"
                  loading="lazy"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between font-mono-meta text-[#0B1319]/50">
                <span>Wertgutscheine · 10 € bis 100 €</span>
                <span>Online &amp; vor Ort</span>
              </figcaption>
            </figure>
          </div>

          {/* Crisp Editorial Copy */}
          <div className="lg:col-span-6">
            <span className="font-mono-meta text-[#0B1319]/50">06 / Gutscheine</span>
            <h2 className="mt-3 font-serif text-4xl leading-[1.04] tracking-[-0.02em] text-[#0B1319] sm:text-5xl">
              Norderney verschenken.
            </h2>
            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-[#0B1319]/70">
              Unsere Wertgutscheine von 10 € bis 100 € sind das passende Geschenk für
              Insel-Liebhaber — online bestellbar im offiziellen Schmuggler-Shop oder direkt zum
              Mitnehmen im Birkenweg 24.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href={RESTAURANT.voucherShopUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 border border-[#0B1319] bg-[#0B1319] px-6 py-3 text-sm font-medium text-[#FAFAF8] transition hover:bg-transparent hover:text-[#0B1319]"
              >
                <span>Gutschein online bestellen</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={RESTAURANT.phoneHref}
                className="border-b border-[#0B1319]/30 pb-1 text-sm font-medium text-[#0B1319] transition hover:border-[#0B1319]"
              >
                Vor Ort abholen · {RESTAURANT.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
