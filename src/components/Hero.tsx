import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, X } from 'lucide-react';
import { RESTAURANT } from '../data/restaurantData';

export function Hero() {
  const [noticeOpen, setNoticeOpen] = useState(true);
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const titleY = useTransform(scrollYProgress, [0, 1], ['0%', '26%']);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      id="hafen"
      ref={heroRef}
      className="relative flex h-[100svh] min-h-[640px] max-h-[1080px] w-full flex-col justify-between overflow-hidden bg-[#1D1A17]"
    >
      {/* Full-bleed sunlit authentic dining room with subtle scroll parallax */}
      <motion.div style={{ y: imgY }} className="absolute inset-0 scale-[1.06]">
        <img
          src="./images/interior-hall.jpg"
          alt="Sonnendurchfluteter Gastraum im Restaurant Schmuggler auf Norderney"
          className="h-full w-full object-cover object-center brightness-[0.82] contrast-[1.06]"
        />
        {/* Rich warm cinema scrim so bright cream typography pops effortlessly */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#120F0C]/70 via-[#120F0C]/48 to-[#120F0C]/75" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(14,11,9,0.42)_0%,rgba(14,11,9,0.12)_68%,transparent_100%)]" />
      </motion.div>

      {/* Top spacer for floating nav */}
      <div className="h-[74px]" />

      {/* Center Iconic Wordmark (Barr-inspired pure hospitality confidence) */}
      <motion.div
        style={{ y: titleY, opacity: titleOpacity }}
        className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-5 text-center"
      >
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="wordmark-display text-[clamp(2.5rem,9vw,8.25rem)] font-medium uppercase leading-[0.92] tracking-[0.06em] text-[#FCFBF7] drop-shadow-[0_8px_36px_rgba(10,8,6,0.58)]"
        >
          Schmuggler
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 text-[11px] font-medium uppercase tracking-[0.2em] text-[#FCFBF7]/95 drop-shadow-[0_2px_14px_rgba(0,0,0,0.65)] sm:text-[13.5px] sm:tracking-[0.26em]"
        >
          Norderney · Insel-Restaurant seit 1973
        </motion.p>
      </motion.div>

      {/* Bottom Row: Subtle Scroll Cue (left) + Barr-Style Seasonal Card (right) */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-end justify-between gap-6 px-5 pb-7 sm:px-8 sm:pb-9 lg:px-12">
        <a
          href="#haus"
          className="group inline-flex items-center gap-2.5 text-[12px] font-medium uppercase tracking-[0.16em] text-[#F6F3EC]/90 transition hover:text-white"
        >
          <span>Entdecken</span>
          <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-1" />
        </a>

        {noticeOpen && (
          <motion.aside
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Aktuelle Küchenzeiten"
            className="relative hidden w-[320px] bg-[#F6F3EC] p-6 text-center text-[#1B1917] shadow-[0_20px_50px_rgba(12,10,8,0.28)] sm:block"
          >
            <button
              type="button"
              onClick={() => setNoticeOpen(false)}
              aria-label="Hinweis schließen"
              className="absolute right-3 top-3 p-1 text-[#1B1917]/45 transition hover:text-[#1B1917] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>

            <h2 className="font-serif text-[21px] font-medium leading-snug text-[#1B1917]">
              Winter &amp; Feiertage
              <br />
              im Schmuggler
            </h2>

            <p className="mt-2.5 text-[12.5px] leading-relaxed text-[#1B1917]/72">
              Küche 11:30–13:30 &amp; 17:00–21:00 Uhr. Ab 26. Dezember bis 6. Januar durchgehend
              geöffnet. Reservierung unter {RESTAURANT.phoneDisplay}.
            </p>

            <a
              href="#kontakt"
              className="mt-4 inline-block border border-[#1B1917] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1B1917] transition hover:bg-[#1B1917] hover:text-[#F6F3EC]"
            >
              Alle Zeiten
            </a>
          </motion.aside>
        )}
      </div>
    </section>
  );
}
