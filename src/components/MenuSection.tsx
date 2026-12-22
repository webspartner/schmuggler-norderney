import { useMemo, useState } from 'react';
import {
  Anchor,
  Fish,
  Leaf,
  Phone,
  Search,
  Sparkles,
  Sprout,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  RESTAURANT,
  type DietaryTag,
  type MenuCategoryId,
} from '../data/restaurantData';

interface MenuSectionProps {
  activeCategory: MenuCategoryId | 'alle';
  onCategoryChange: (cat: MenuCategoryId | 'alle') => void;
}

const TAG_META: Record<DietaryTag, { label: string; className: string }> = {
  fisch: {
    label: 'Nordsee & Fisch',
    className: 'bg-[#0F2438]/10 text-[#0F2438] border-[#0F2438]/15',
  },
  'haus-spezialitaet': {
    label: 'Haus-Spezialität',
    className: 'bg-[#B88B4A]/15 text-[#7A5522] border-[#B88B4A]/30',
  },
  vegetarisch: {
    label: 'Vegetarisch',
    className: 'bg-emerald-900/10 text-emerald-900 border-emerald-900/15',
  },
  vegan: {
    label: 'Vegan / Option',
    className: 'bg-teal-900/10 text-teal-900 border-teal-900/15',
  },
};

export function MenuSection({ activeCategory, onCategoryChange }: MenuSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [dietFilter, setDietFilter] = useState<DietaryTag | 'alle'>('alle');

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (activeCategory !== 'alle' && item.category !== activeCategory) return false;
      if (dietFilter !== 'alle' && !item.tags?.includes(dietFilter)) return false;
      if (q) {
        return (
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [activeCategory, dietFilter, searchQuery]);

  const groupedCategories = useMemo(() => {
    const cats =
      activeCategory === 'alle'
        ? MENU_CATEGORIES
        : MENU_CATEGORIES.filter((c) => c.id === activeCategory);

    return cats
      .map((cat) => ({
        category: cat,
        items: filteredItems.filter((item) => item.category === cat.id),
      }))
      .filter((group) => group.items.length > 0);
  }, [activeCategory, filteredItems]);

  const resetFilters = () => {
    onCategoryChange('alle');
    setDietFilter('alle');
    setSearchQuery('');
  };

  return (
    <section id="speisekarte" className="linen-texture py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#966D34]">
            <UtensilsCrossed className="h-3.5 w-3.5" />
            <span>Die Kombüse · Speisekarte</span>
          </div>
          <h2 className="mt-3 font-serif text-4xl font-semibold text-[#0F2438] sm:text-5xl">
            Speisen &amp; Genießen
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#4C5A68] sm:text-base">
            Von der Greetsieler Krabbensuppe über fangfrische Kutterscholle und deftige Schnitzel bis
            zur liebevollen Kinderkarte — stöbern Sie durch unsere gesamte Karte.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="mt-12 rounded-2xl border border-[#0F2438]/10 bg-[#FAF8F4] p-4 shadow-[0_12px_36px_rgba(15,36,56,0.06)] sm:p-6">
          {/* Category Pills */}
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Speisekarten-Kategorien"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'alle'}
              onClick={() => onCategoryChange('alle')}
              className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition cursor-pointer ${
                activeCategory === 'alle'
                  ? 'bg-[#0F2438] text-[#FAF8F4] shadow-sm'
                  : 'bg-[#EFEAE0] text-[#4C5A68] hover:bg-[#E2DACB] hover:text-[#0F2438]'
              }`}
            >
              Alle ({MENU_ITEMS.length})
            </button>
            {MENU_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                onClick={() => onCategoryChange(cat.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-[#0F2438] text-[#FAF8F4] shadow-sm'
                    : 'bg-[#EFEAE0] text-[#4C5A68] hover:bg-[#E2DACB] hover:text-[#0F2438]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search + Dietary Quick Filters */}
          <div className="mt-4 flex flex-col gap-3 border-t border-[#0F2438]/8 pt-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7B8894]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Gericht oder Zutat suchen (z. B. Scholle, Bratkartoffeln, Steak)…"
                aria-label="In der Speisekarte suchen"
                className="w-full rounded-full border border-[#0F2438]/15 bg-white py-2.5 pl-10 pr-9 text-sm text-[#1A232C] placeholder:text-[#7B8894] focus:border-[#0F2438] focus:outline-none focus:ring-2 focus:ring-[#0F2438]/15"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Suche zurücksetzen"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7B8894] hover:text-[#0F2438]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 text-xs font-medium text-[#7B8894]">Filter:</span>
              {(
                [
                  { id: 'alle', label: 'Alle', icon: Anchor },
                  { id: 'haus-spezialitaet', label: 'Empfehlungen', icon: Sparkles },
                  { id: 'fisch', label: 'Fisch', icon: Fish },
                  { id: 'vegetarisch', label: 'Vegetarisch', icon: Leaf },
                  { id: 'vegan', label: 'Vegan', icon: Sprout },
                ] as const
              ).map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setDietFilter(id)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                    dietFilter === id
                      ? 'border-[#B88B4A] bg-[#B88B4A]/15 text-[#7A5522]'
                      : 'border-[#0F2438]/12 bg-white text-[#4C5A68] hover:border-[#0F2438]/30'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Menu Groups */}
        {groupedCategories.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-dashed border-[#0F2438]/20 bg-[#FAF8F4] px-6 py-14 text-center">
            <p className="font-serif text-2xl text-[#0F2438]">
              Keine passenden Gerichte gefunden.
            </p>
            <p className="mt-2 text-sm text-[#4C5A68]">
              Versuchen Sie einen anderen Suchbegriff oder setzen Sie die Filter zurück.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex items-center rounded-full bg-[#0F2438] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F4] hover:bg-[#16314A] cursor-pointer"
            >
              Alle Gerichte anzeigen
            </button>
          </div>
        ) : (
          <div className="mt-12 space-y-14">
            {groupedCategories.map(({ category, items }) => (
              <div key={category.id}>
                <div className="flex flex-col justify-between gap-2 border-b border-[#0F2438]/15 pb-4 sm:flex-row sm:items-end">
                  <div className="flex items-baseline gap-3">
                    <span className="font-serif text-lg italic text-[#966D34]">
                      {category.nauticalCode}
                    </span>
                    <h3 className="font-serif text-3xl font-semibold text-[#0F2438] sm:text-4xl">
                      {category.label}
                    </h3>
                  </div>
                  <p className="text-sm text-[#4C5A68]">{category.subtitle}</p>
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className={`group rounded-xl border p-5 transition duration-200 ${
                        item.highlight
                          ? 'border-[#B88B4A]/45 bg-[#FAF8F4] shadow-[0_8px_24px_rgba(184,139,74,0.09)]'
                          : 'border-[#0F2438]/10 bg-white/80 hover:border-[#0F2438]/25 hover:bg-white'
                      }`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <h4 className="font-serif text-xl font-semibold text-[#0F2438] sm:text-[22px] leading-snug">
                          {item.name}
                        </h4>
                        {item.tags && item.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {item.tags.map((tag) => (
                              <span
                                key={tag}
                                className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.1em] ${TAG_META[tag].className}`}
                              >
                                {TAG_META[tag].label}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[#4C5A68]">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Sustainability, Takeaway & Allergen Info Strip */}
        <div className="mt-16 grid gap-6 rounded-2xl border border-[#0F2438]/12 bg-[#EFEAE0] p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
          <div className="flex items-start gap-4 lg:col-span-8">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0F2438] text-[#D4A866]">
              <Sprout className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-serif text-2xl font-semibold text-[#0F2438]">
                Nachhaltige Abholung &amp; Allergen-Auskunft
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4C5A68]">
                Alle Speisen auch zum Abholen: Unser Verpackungsmaterial aus{' '}
                <strong className="font-semibold text-[#1A232C]">Zuckerrohrfasern</strong> ist
                biologisch abbaubar und kann über die Bio-Tonne entsorgt werden — auch bei unseren
                Salat- und Suppenschalen achten wir auf Nachhaltigkeit. Aktuelle Tagespreise und
                Auskunft zu enthaltenen Allergenen geben wir gerne persönlich oder telefonisch.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:col-span-4 lg:justify-end">
            <a
              href={RESTAURANT.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0F2438] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF8F4] transition hover:bg-[#16314A]"
            >
              <Phone className="h-3.5 w-3.5 text-[#D4A866]" />
              <span>Bestellen &amp; Fragen: {RESTAURANT.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
