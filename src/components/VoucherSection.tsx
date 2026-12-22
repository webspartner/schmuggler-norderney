import { ArrowRight } from 'lucide-react';
import { RESTAURANT } from '../data/restaurantData';

export function VoucherSection() {
  return (
    <section id="gutscheine" className="bg-[#F6F3EC] py-20 sm:py-24">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-stretch overflow-hidden bg-[#ECE7DD] lg:grid-cols-12">
          {/* Atmospheric Table Photography */}
          <div className="lg:col-span-6">
            <img
              src="./images/interior-napkin-detail.jpg"
              alt="Gedeckter Holztisch mit Schmuggler-Serviette und roter Rose"
              className="h-full min-h-[300px] w-full object-cover"
              loading="lazy"
            />
          </div>

          {/* Warm Editorial Invitation */}
          <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-6 lg:p-16">
            <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-[#9C4A2D]">
              Gutscheine · 10 € bis 100 €
            </p>
            <h2 className="mt-3 font-serif text-4xl font-light leading-[1.06] tracking-[-0.015em] text-[#1B1917] sm:text-5xl">
              Einen Abend auf Norderney verschenken.
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#1B1917]/72">
              Zum Geburtstag, zu Weihnachten oder als Vorfreude auf den nächsten Inselurlaub:
              Unsere Gutscheine gibt es im offiziellen Online-Shop oder direkt vor Ort im Birkenweg
              24.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <a
                href={RESTAURANT.voucherShopUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 bg-[#9C4A2D] px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#F6F3EC] transition hover:bg-[#10293D]"
              >
                <span>Online bestellen</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href={RESTAURANT.phoneHref}
                className="border-b border-[#1B1917]/35 pb-1 text-sm font-medium text-[#1B1917] transition hover:border-[#1B1917]"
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
