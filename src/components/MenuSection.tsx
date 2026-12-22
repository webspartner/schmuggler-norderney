import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Search, X } from 'lucide-react';
import {
  CATEGORY_DEFAULT_PHOTO,
  DISH_PHOTO_MAP,
  MENU_CATEGORIES,
  MENU_ITEMS,
  RESTAURANT,
  type MenuCategoryId,
} from '../data/restaurantData';

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>('fisch');
  const [hoveredDishId, setHoveredDishId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const isSearching = searchQuery.trim().length > 0;

  const visibleItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      return MENU_ITEMS.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q),
      );
    }
    return MENU_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory, searchQuery]);

  const activeCategoryObj = MENU_CATEGORIES.find((c) => c.id === activeCategory)!;

  // Determine the live visual stage photo based on hovered dish or active category
  const activeVisual = useMemo(() => {
    if (hoveredDishId && DISH_PHOTO_MAP[hoveredDishId]) {
      return DISH_PHOTO_MAP[hoveredDishId];
    }
    return CATEGORY_DEFAULT_PHOTO[activeCategory];
  }, [activeCategory, hoveredDishId]);

  return (
    <section id="kombuese" className="bg-[#F6F3EC] py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Top Heading + Search */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#1B1917]/12 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-[#9C4A2D]">
              Die Kombüse
            </p>
            <h2 className="mt-2 font-serif text-5xl font-light tracking-[-0.02em] text-[#1B1917] sm:text-6xl">
              Speisekarte
            </h2>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1B1917]/40" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Gericht suchen (z. B. Scholle, Steak)…"
              aria-label="Speisekarte durchsuchen"
              className="w-full border-b border-[#1B1917]/25 bg-transparent py-2 pl-6 pr-6 text-sm text-[#1B1917] placeholder:text-[#1B1917]/42 focus:border-[#10293D] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Suche löschen"
                className="absolute right-0 top-1/2 -translate-y-1/2 text-[#1B1917]/45 hover:text-[#1B1917]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Navigation — Tactile, Clean, No Scrollbars */}
        <div
          className="no-scrollbar mt-6 flex items-center gap-x-7 gap-y-3 overflow-x-auto pb-2 lg:flex-wrap lg:overflow-visible"
          role="tablist"
          aria-label="Speisekarten-Kategorien"
        >
          {MENU_CATEGORIES.map((cat) => {
            const selected = !isSearching && activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => {
                  setSearchQuery('');
                  setHoveredDishId(null);
                  setActiveCategory(cat.id);
                }}
                className={`relative shrink-0 whitespace-nowrap pb-2 text-[14px] transition-colors cursor-pointer ${
                  selected
                    ? 'font-semibold text-[#10293D]'
                    : 'font-normal text-[#1B1917]/55 hover:text-[#1B1917]'
                }`}
              >
                {cat.label}
                {selected && (
                  <motion.span
                    layoutId="activeMenuUnderline"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#9C4A2D]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Living 2-Pane Menu Spread: Sticky Crossfading Photo Stage + Tactile Menu Sheet */}
        <div className="mt-10 grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Photo Stage */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden bg-[#E5DFD3]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeVisual.src}
                  src={activeVisual.src}
                  alt={activeVisual.caption}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>
            </div>
            <p className="mt-3.5 text-[13px] italic text-[#1B1917]/65 font-serif">
              {activeVisual.caption}
            </p>

            {/* Quiet Takeaway & Sustainability Note */}
            <div className="mt-8 border-t border-[#1B1917]/12 pt-5 text-[13px] leading-relaxed text-[#1B1917]/65">
              <p>
                Alle Gerichte auch zum Abholen — verpackt in biologisch abbaubaren Schalen aus
                Zuckerrohrfasern (Bio-Tonne). Tagespreise &amp; Allergene nennen wir Ihnen gerne
                telefonisch unter{' '}
                <a
                  href={RESTAURANT.phoneHref}
                  className="font-medium text-[#10293D] underline decoration-[#10293D]/35 underline-offset-4 hover:decoration-[#10293D]"
                >
                  {RESTAURANT.phoneDisplay}
                </a>
                .
              </p>
            </div>
          </div>

          {/* Right Interactive Menu Ledger */}
          <div className="lg:col-span-7">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-serif text-3xl font-light text-[#1B1917] sm:text-4xl">
                {isSearching ? `Suchergebnisse für „${searchQuery}“` : activeCategoryObj.label}
              </h3>
              {!isSearching && (
                <span className="text-sm text-[#1B1917]/55">{activeCategoryObj.subtitle}</span>
              )}
            </div>

            {visibleItems.length === 0 ? (
              <div className="border-t border-[#1B1917]/12 py-12">
                <p className="font-serif text-2xl text-[#1B1917]">
                  Leider kein passendes Gericht gefunden.
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="mt-3 text-sm font-medium text-[#9C4A2D] underline underline-offset-4 cursor-pointer"
                >
                  Suche zurücksetzen
                </button>
              </div>
            ) : (
              <AnimatePresence mode="wait">
                <motion.ul
                  key={isSearching ? `search-${searchQuery}` : activeCategory}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28 }}
                  className="divide-y divide-[#1B1917]/12 border-y border-[#1B1917]/12"
                >
                  {visibleItems.map((item) => {
                    const hasPhoto = Boolean(DISH_PHOTO_MAP[item.id]);
                    const dietaryText = item.tags?.includes('vegan')
                      ? 'vegan / Option'
                      : item.tags?.includes('vegetarisch')
                        ? 'vegetarisch'
                        : item.tags?.includes('haus-spezialitaet')
                          ? 'Hausklassiker'
                          : null;

                    return (
                      <li
                        key={item.id}
                        onMouseEnter={() => {
                          if (hasPhoto) setHoveredDishId(item.id);
                        }}
                        onFocus={() => {
                          if (hasPhoto) setHoveredDishId(item.id);
                        }}
                        className="group py-5 transition-colors hover:bg-[#ECE7DD]/55 -mx-3 px-3"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-3">
                          <h4 className="font-serif text-[22px] font-normal leading-snug text-[#1B1917] transition-colors group-hover:text-[#10293D]">
                            {item.name}
                          </h4>
                          {dietaryText && (
                            <span className="font-serif text-[14px] italic text-[#9C4A2D]">
                              {dietaryText}
                            </span>
                          )}
                        </div>
                        <p className="mt-1.5 max-w-2xl text-[14.5px] leading-relaxed text-[#1B1917]/68">
                          {item.description}
                        </p>
                      </li>
                    );
                  })}
                </motion.ul>
              </AnimatePresence>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
