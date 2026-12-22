import { ArrowUpRight, Sparkles } from 'lucide-react';
import { SIGNATURE_DISHES, type MenuCategoryId } from '../data/restaurantData';

interface SignatureDishesProps {
  onSelectCategory: (category: MenuCategoryId) => void;
}

export function SignatureDishes({ onSelectCategory }: SignatureDishesProps) {
  return (
    <section
      id="spezialitaeten"
      className="chart-grid relative overflow-hidden bg-[#0F2438] py-24 text-[#FAF8F4] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#D4A866]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Aus unserer Kombüse</span>
            </div>
            <h2 className="mt-3 font-serif text-4xl font-semibold leading-tight text-[#FAF8F4] sm:text-5xl">
              Frische Zutaten,{' '}
              <span className="italic font-normal text-[#E7C996]">ehrliche Spezialitäten</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#FAF8F4]/75 sm:text-base">
            Von fangfrischer Kutterscholle bis zum herzhaften Rumpsteak: Entdecken Sie unsere
            beliebtesten Gerichte — frisch zubereitet zum Genießen im Haus oder zum Mitnehmen.
          </p>
        </div>

        {/* 6-Card Authentic Food Photography Grid */}
        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {SIGNATURE_DISHES.map((dish, idx) => (
            <article
              key={dish.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#FAF8F4]/10 bg-[#16314A]/75 shadow-[0_18px_45px_rgba(9,23,36,0.35)] transition duration-300 hover:-translate-y-1 hover:border-[#D4A866]/45"
            >
              <div className="relative aspect-[16/11] overflow-hidden bg-[#091724]">
                <img
                  src={dish.image}
                  alt={dish.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#091724]/80 via-[#091724]/15 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full border border-[#D4A866]/35 bg-[#091724]/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E7C996] backdrop-blur-sm">
                  0{idx + 1} · {dish.kicker}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-[#FAF8F4] transition-colors group-hover:text-[#E7C996]">
                    {dish.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#FAF8F4]/78">
                    {dish.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#FAF8F4]/10">
                  <button
                    type="button"
                    onClick={() => onSelectCategory(dish.menuCategory)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#D4A866] transition hover:text-[#FAF8F4] cursor-pointer"
                  >
                    <span>In der Speisekarte ansehen</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
