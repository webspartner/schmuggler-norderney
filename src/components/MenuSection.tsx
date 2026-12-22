import { useMemo, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  RESTAURANT,
  SIGNATURE_DISHES,
  type MenuCategoryId,
} from '../data/restaurantData';

const FEATURED_FOUR = SIGNATURE_DISHES.slice(0, 4);

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId | 'alle'>('fisch');
  const [searchQuery, setSearchQuery] = useState('');

  const isSearching = searchQuery.trim().length > 0;

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (!q && activeCategory !== 'alle' && item.category !== activeCategory) return false;
      if (q) {
        return (
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [activeCategory, searchQuery]);

  const groupedCategories = useMemo(() => {
    const cats =
      isSearching || activeCategory === 'alle'
        ? MENU_CATEGORIES
        : MENU_CATEGORIES.filter((c) => c.id === activeCategory);

    return cats
      .map((cat) => ({
        category: cat,
        items: filteredItems.filter((item) => item.category === cat.id),
      }))
      .filter((group) => group.items.length > 0);
  }, [activeCategory, filteredItems, isSearching]);

  return (
    <section id="kombuese" className="border-t border-[#0B1319]/10 bg-[#FAFAF8] py-20 sm:py-28">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Editorial Header */}
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="font-mono-meta text-[#0B1319]/50">02 / Die Kombüse</span>
            <h2 className="mt-3 font-serif text-5xl leading-[1.0] tracking-[-0.02em] text-[#0B1319] sm:text-6xl">
              Speisekarte
            </h2>
          </div>
          <p className="text-[15px] leading-relaxed text-[#0B1319]/68 lg:col-span-5">
            Nordsee-Fisch, klassische Schnitzel, Rumpsteak und eine eigene Kinderkarte — frisch
            zubereitet für den Gastraum oder in kompostierbaren Verpackungen zum Mitnehmen.
          </p>
        </div>

        {/* Clean Unobstructed Signature Food Strip (4 real dishes, zero overlays) */}
        <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {FEATURED_FOUR.map((dish) => (
            <button
              key={dish.id}
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory(dish.menuCategory);
              }}
              className="group text-left focus:outline-none cursor-pointer"
            >
              <div className="overflow-hidden bg-[#EAE8E3]">
                <img
                  src={dish.image}
                  alt={dish.title}
                  className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  loading="lazy"
                />
              </div>
              <div className="mt-3 flex items-baseline justify-between gap-2">
                <h3 className="font-serif text-xl text-[#0B1319] transition group-hover:text-[#143B5C]">
                  {dish.title}
                </h3>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#0B1319]/35 transition group-hover:text-[#0B1319]" />
              </div>
              <p className="mt-0.5 text-xs text-[#0B1319]/55">{dish.kicker}</p>
            </button>
          ))}
        </div>

        {/* Architectural Category Tabs + Inline Search */}
        <div className="mt-14 flex flex-col gap-5 border-y border-[#0B1319]/12 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            className="no-scrollbar flex items-center gap-x-6 gap-y-2 overflow-x-auto lg:flex-wrap lg:overflow-visible"
            role="tablist"
            aria-label="Kategorien der Speisekarte"
          >
            {MENU_CATEGORIES.map((cat) => {
              const active = !isSearching && activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory(cat.id);
                  }}
                  className={`shrink-0 whitespace-nowrap border-b-2 pb-1 text-[13px] font-medium transition cursor-pointer ${
                    active
                      ? 'border-[#0B1319] text-[#0B1319]'
                      : 'border-transparent text-[#0B1319]/50 hover:text-[#0B1319]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
            <button
              type="button"
              role="tab"
              aria-selected={!isSearching && activeCategory === 'alle'}
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('alle');
              }}
              className={`shrink-0 whitespace-nowrap border-b-2 pb-1 text-[13px] font-medium transition cursor-pointer ${
                !isSearching && activeCategory === 'alle'
                  ? 'border-[#0B1319] text-[#0B1319]'
                  : 'border-transparent text-[#0B1319]/50 hover:text-[#0B1319]'
              }`}
            >
              Alle ({MENU_ITEMS.length})
            </button>
          </div>

          <div className="relative w-full shrink-0 lg:w-64">
            <Search className="pointer-events-none absolute left-0 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#0B1319]/40" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Karte durchsuchen…"
              aria-label="In der Speisekarte suchen"
              className="w-full border-b border-[#0B1319]/20 bg-transparent py-1.5 pl-6 pr-6 text-sm text-[#0B1319] placeholder:text-[#0B1319]/40 focus:border-[#0B1319] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Suche löschen"
                className="absolute right-0 top-1/2 -translate-y-1/2 text-[#0B1319]/45 hover:text-[#0B1319]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Clean Typographic Ledger */}
        {groupedCategories.length === 0 ? (
          <div className="py-16 text-center">
            <p className="font-serif text-3xl text-[#0B1319]">Kein Treffer für „{searchQuery}“</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('alle');
              }}
              className="mt-4 border-b border-[#0B1319] pb-0.5 text-sm font-medium text-[#0B1319] cursor-pointer"
            >
              Gesamte Speisekarte anzeigen
            </button>
          </div>
        ) : (
          <div className="mt-10 space-y-14">
            {groupedCategories.map(({ category, items }) => (
              <div key={category.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono-meta text-[#0B1319]/40">{category.nauticalCode}</span>
                    <h3 className="font-serif text-3xl text-[#0B1319] sm:text-4xl">
                      {category.label}
                    </h3>
                  </div>
                  <p className="text-xs text-[#0B1319]/55">{category.subtitle}</p>
                </div>

                <div className="grid grid-cols-1 border-t border-[#0B1319]/12 md:grid-cols-2 md:gap-x-12">
                  {items.map((item) => {
                    const noteLabels = (item.tags || [])
                      .filter((t) => t === 'vegetarisch' || t === 'vegan' || t === 'haus-spezialitaet')
                      .map((t) =>
                        t === 'haus-spezialitaet'
                          ? 'Hausklassiker'
                          : t === 'vegan'
                            ? 'Vegan / Option'
                            : 'Vegetarisch',
                      );

                    return (
                      <div
                        key={item.id}
                        className="border-b border-[#0B1319]/10 py-5"
                      >
                        <div className="flex items-baseline justify-between gap-4">
                          <h4 className="text-[16px] font-medium text-[#0B1319]">
                            {item.name}
                          </h4>
                          {noteLabels.length > 0 && (
                            <span className="font-mono-meta shrink-0 text-[#143B5C]">
                              {noteLabels[0]}
                            </span>
                          )}
                        </div>
                        <p className="mt-1.5 text-[14px] leading-relaxed text-[#0B1319]/62">
                          {item.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Minimal Footnote Strip */}
        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-[#0B1319]/12 pt-6 text-xs leading-relaxed text-[#0B1319]/60 sm:flex-row sm:items-center">
          <p className="max-w-2xl">
            Alle Gerichte auch zum Abholen in biologisch abbaubaren Verpackungen aus
            Zuckerrohrfasern (Bio-Tonne). Aktuelle Tagespreise &amp; Allergen-Auskunft erhalten Sie
            gerne telefonisch.
          </p>
          <a
            href={RESTAURANT.phoneHref}
            className="shrink-0 font-medium text-[#0B1319] underline decoration-[#0B1319]/30 underline-offset-4 hover:decoration-[#0B1319]"
          >
            Bestellen &amp; Fragen: {RESTAURANT.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
