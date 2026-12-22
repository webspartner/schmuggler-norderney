import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/restaurantData';

// Curated editorial asymmetric mosaic — 7 distinct atmospheric photographs
const EDITORIAL_SHOTS = [
  { item: GALLERY_ITEMS[2], span: 'md:col-span-7', aspect: 'aspect-[16/10]' }, // Terrace
  { item: GALLERY_ITEMS[3], span: 'md:col-span-5', aspect: 'aspect-[4/3] md:aspect-auto md:h-full' }, // Fischpfanne
  { item: GALLERY_ITEMS[5], span: 'md:col-span-4', aspect: 'aspect-[4/5]' }, // Ship lamp & sailor mural
  { item: GALLERY_ITEMS[4], span: 'md:col-span-4', aspect: 'aspect-[4/5]' }, // Warm evening tables
  { item: GALLERY_ITEMS[8], span: 'md:col-span-4', aspect: 'aspect-[4/5]' }, // Seagull window
  { item: GALLERY_ITEMS[6], span: 'md:col-span-5', aspect: 'aspect-[4/3]' }, // Kutterscholle
  { item: GALLERY_ITEMS[7], span: 'md:col-span-7', aspect: 'aspect-[16/10]' }, // Long timber table
];

export function GallerySection() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((p) => (p === null ? null : (p + 1) % EDITORIAL_SHOTS.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((p) =>
          p === null ? null : (p - 1 + EDITORIAL_SHOTS.length) % EDITORIAL_SHOTS.length,
        );
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIdx]);

  const active = lightboxIdx !== null ? EDITORIAL_SHOTS[lightboxIdx].item : null;

  return (
    <section id="galerie" className="paper-grain bg-[#ECE7DD] py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 pb-10 md:flex-row md:items-end">
          <div>
            <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-[#9C4A2D]">
              Eindrücke
            </p>
            <h2 className="mt-2 font-serif text-5xl font-light tracking-[-0.02em] text-[#1B1917] sm:text-6xl">
              Gastraum, Terrasse &amp; Küche
            </h2>
          </div>
          <p className="max-w-sm text-[14.5px] leading-relaxed text-[#1B1917]/68">
            Dunkle Eichenbalken, alte Schiffslampen, Sommerabende unter dem Terrassendach — ein
            Blick hinein.
          </p>
        </div>

        {/* Asymmetric Editorial Photo Story — Pure Unobstructed Photography */}
        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-12">
          {EDITORIAL_SHOTS.map(({ item, span, aspect }, idx) => (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: (idx % 3) * 0.06 }}
              onClick={() => setLightboxIdx(idx)}
              aria-label={item.caption}
              className={`group overflow-hidden bg-[#DCD5C8] text-left focus:outline-none cursor-pointer ${span}`}
            >
              <img
                src={item.src}
                alt={item.alt}
                className={`w-full object-cover transition duration-700 ease-out group-hover:scale-[1.035] ${aspect}`}
                loading="lazy"
              />
            </motion.button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {active && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.caption}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#15120F]/95 p-4 sm:p-8"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="relative flex w-full max-w-5xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex w-full items-center justify-between text-[#F6F3EC]">
              <span className="text-xs tracking-[0.14em] uppercase text-[#F6F3EC]/60">
                {lightboxIdx + 1} / {EDITORIAL_SHOTS.length}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Schließen"
                className="p-1.5 text-[#F6F3EC]/70 transition hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex w-full items-center justify-center">
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx(
                    (lightboxIdx - 1 + EDITORIAL_SHOTS.length) % EDITORIAL_SHOTS.length,
                  )
                }
                aria-label="Vorheriges Bild"
                className="absolute left-2 z-10 inline-flex h-11 w-11 items-center justify-center bg-[#15120F]/65 text-[#F6F3EC] transition hover:bg-[#15120F] cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <img
                src={active.src}
                alt={active.alt}
                className="max-h-[78vh] w-auto object-contain"
              />

              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((lightboxIdx + 1) % EDITORIAL_SHOTS.length)
                }
                aria-label="Nächstes Bild"
                className="absolute right-2 z-10 inline-flex h-11 w-11 items-center justify-center bg-[#15120F]/65 text-[#F6F3EC] transition hover:bg-[#15120F] cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 w-full font-serif text-lg italic text-[#F6F3EC]/85">
              {active.caption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
