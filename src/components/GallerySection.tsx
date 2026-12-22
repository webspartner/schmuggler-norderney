import { useEffect, useState } from 'react';
import { Camera, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/restaurantData';

type GalleryFilter = 'alle' | GalleryItem['category'];

const FILTERS: { id: GalleryFilter; label: string }[] = [
  { id: 'alle', label: 'Alle Eindrücke' },
  { id: 'ambiente', label: 'Gastraum & Terrasse' },
  { id: 'kombuese', label: 'Aus der Kombüse' },
  { id: 'details', label: 'Maritime Details' },
];

export function GallerySection() {
  const [filter, setFilter] = useState<GalleryFilter>('alle');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const visibleItems =
    filter === 'alle'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length,
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleItems.length) % visibleItems.length,
        );
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIdx, visibleItems.length]);

  const activePhoto = lightboxIdx !== null ? visibleItems[lightboxIdx] : null;

  return (
    <section id="galerie" className="linen-texture py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Filter */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#966D34]">
              <Camera className="h-3.5 w-3.5" />
              <span>Einblicke</span>
            </div>
            <h2 className="mt-3 font-serif text-4xl font-semibold text-[#0F2438] sm:text-5xl">
              Urige Atmosphäre,{' '}
              <span className="italic font-normal text-[#966D34]">echte Bilder</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  setFilter(f.id);
                  setLightboxIdx(null);
                }}
                className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition cursor-pointer ${
                  filter === f.id
                    ? 'bg-[#0F2438] text-[#FAF8F4]'
                    : 'bg-[#EFEAE0] text-[#4C5A68] hover:bg-[#E2DACB] hover:text-[#0F2438]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Curated Grid */}
        <div className="mt-12 grid auto-rows-[240px] gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className={`group relative overflow-hidden rounded-2xl bg-[#0F2438] text-left focus:outline-none focus:ring-2 focus:ring-[#B88B4A] cursor-pointer ${
                item.span === 'wide' && filter === 'alle' ? 'sm:col-span-2' : ''
              }`}
            >
              <img
                src={item.src}
                alt={item.alt}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#091724]/80 via-[#091724]/15 to-transparent opacity-80 transition group-hover:opacity-95" />
              <div className="absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#091724]/60 text-[#FAF8F4] opacity-0 backdrop-blur-sm transition group-hover:opacity-100">
                <Expand className="h-3.5 w-3.5" />
              </div>
              <div className="absolute inset-x-4 bottom-4">
                <p className="font-serif text-lg font-medium text-[#FAF8F4] leading-snug">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Keyboard-Accessible Lightbox */}
      {activePhoto && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#091724]/95 p-4 backdrop-blur-md"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-5xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Schließen"
              className="absolute -top-12 right-0 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#FAF8F4]/25 text-[#FAF8F4] transition hover:border-[#D4A866] hover:text-[#D4A866] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative flex w-full items-center justify-center">
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx(
                    (lightboxIdx - 1 + visibleItems.length) % visibleItems.length,
                  )
                }
                aria-label="Vorheriges Bild"
                className="absolute left-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#FAF8F4]/25 bg-[#091724]/70 text-[#FAF8F4] backdrop-blur-sm transition hover:border-[#D4A866] hover:text-[#D4A866] sm:left-4 cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[76vh] w-auto rounded-xl object-contain shadow-2xl"
              />

              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((lightboxIdx + 1) % visibleItems.length)
                }
                aria-label="Nächstes Bild"
                className="absolute right-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#FAF8F4]/25 bg-[#091724]/70 text-[#FAF8F4] backdrop-blur-sm transition hover:border-[#D4A866] hover:text-[#D4A866] sm:right-4 cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 flex w-full items-center justify-between gap-4 px-2 text-sm text-[#FAF8F4]/85">
              <p className="font-serif text-xl text-[#FAF8F4]">{activePhoto.caption}</p>
              <span className="shrink-0 text-xs font-medium uppercase tracking-[0.16em] text-[#D4A866]">
                {lightboxIdx + 1} / {visibleItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
