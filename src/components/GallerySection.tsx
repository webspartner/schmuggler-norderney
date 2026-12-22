import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/restaurantData';

type GalleryFilter = 'alle' | GalleryItem['category'];

const FILTERS: { id: GalleryFilter; label: string }[] = [
  { id: 'alle', label: 'Alle' },
  { id: 'ambiente', label: 'Gastraum & Terrasse' },
  { id: 'kombuese', label: 'Kombüse' },
  { id: 'details', label: 'Details' },
];

export function GallerySection() {
  const [filter, setFilter] = useState<GalleryFilter>('alle');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const visibleItems =
    filter === 'alle'
      ? GALLERY_ITEMS.slice(0, 9)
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
    <section id="galerie" className="bg-[#FAFAF8] py-20 sm:py-28">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Header + Minimal Filter Tabs */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#0B1319]/10 pb-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono-meta text-[#0B1319]/50">04 / Einblicke</span>
            <h2 className="mt-3 font-serif text-5xl leading-[1.0] tracking-[-0.02em] text-[#0B1319] sm:text-6xl">
              Galerie
            </h2>
          </div>

          <div className="flex flex-wrap gap-6">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  setFilter(f.id);
                  setLightboxIdx(null);
                }}
                className={`pb-1 text-[13px] font-medium transition cursor-pointer ${
                  filter === f.id
                    ? 'border-b border-[#0B1319] text-[#0B1319]'
                    : 'text-[#0B1319]/50 hover:text-[#0B1319]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Clean Pure-Photography Grid — Zero Text Overlays */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="group overflow-hidden bg-[#EAE8E3] text-left focus:outline-none focus:ring-1 focus:ring-[#0B1319] cursor-pointer"
            >
              <img
                src={item.src}
                alt={item.alt}
                className="aspect-[3/2] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                loading="lazy"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Minimal Fullscreen Lightbox */}
      {activePhoto && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1319]/96 p-4 sm:p-8"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="relative flex w-full max-w-5xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex w-full items-center justify-between text-[#FAFAF8]">
              <span className="font-mono-meta text-[#FAFAF8]/55">
                {String(lightboxIdx + 1).padStart(2, '0')} / {String(visibleItems.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Schließen"
                className="inline-flex h-9 w-9 items-center justify-center text-[#FAFAF8]/70 transition hover:text-[#FAFAF8] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex w-full items-center justify-center">
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx(
                    (lightboxIdx - 1 + visibleItems.length) % visibleItems.length,
                  )
                }
                aria-label="Vorheriges Bild"
                className="absolute left-2 z-10 inline-flex h-10 w-10 items-center justify-center bg-[#0B1319]/70 text-[#FAFAF8] transition hover:bg-[#0B1319] cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[76vh] w-auto object-contain"
              />

              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((lightboxIdx + 1) % visibleItems.length)
                }
                aria-label="Nächstes Bild"
                className="absolute right-2 z-10 inline-flex h-10 w-10 items-center justify-center bg-[#0B1319]/70 text-[#FAFAF8] transition hover:bg-[#0B1319] cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 w-full text-left text-sm text-[#FAFAF8]/75">
              {activePhoto.caption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
