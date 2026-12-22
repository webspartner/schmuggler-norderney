import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { RESTAURANT } from '../data/restaurantData';

export function StorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const insetY = useTransform(scrollYProgress, [0, 1], ['28px', '-28px']);

  return (
    <section id="haus" ref={sectionRef} className="paper-grain bg-[#ECE7DD] py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Barrafina-inspired flush architectural block composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Flush Stacked Architectural Blocks */}
          <div className="flex flex-col lg:col-span-5">
            {/* Prussian Maritime Blue Story Block */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-1 flex-col justify-between bg-[#10293D] p-8 text-[#F6F3EC] sm:p-11 lg:p-12"
            >
              <div>
                <img
                  src="./images/house-sketch-white.png"
                  alt="Zeichnung Restaurant Schmuggler Birkenweg 24"
                  className="h-16 w-auto object-contain opacity-90"
                  loading="lazy"
                />

                <h2 className="mt-8 font-serif text-4xl font-light leading-[1.08] tracking-[-0.015em] text-[#F6F3EC] sm:text-[2.75rem]">
                  Zuhause in der Nordhelmsiedlung — seit über fünfzig Jahren.
                </h2>

                <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-[#F6F3EC]/80">
                  <p>
                    Viele unserer Gäste besuchen den Schmuggler seit Jahrzehnten. Manche wurden
                    einst noch von ihren Eltern auf dem Arm hereingetragen und sitzen heute mit der
                    eigenen Familie am Holztisch.
                  </p>
                  <p>
                    Was uns trägt, ist keine schnelle Mode, sondern ehrliche Inselküche: frische
                    Nordsee-Scholle, saftige Steaks, kräftige Schnitzel und eine Mannschaft, die ihr
                    Handwerk liebt.
                  </p>
                </div>
              </div>

              <div className="mt-10 flex items-center gap-8 border-t border-[#F6F3EC]/15 pt-6 text-xs uppercase tracking-[0.16em] text-[#F6F3EC]/65">
                <span>Gegründet {RESTAURANT.foundedYear}</span>
                <span>Birkenweg 24</span>
              </div>
            </motion.div>

            {/* Terracotta Brick Action Block — docked flush below */}
            <a
              href={RESTAURANT.phoneHref}
              className="group flex items-center justify-between bg-[#9C4A2D] px-8 py-7 text-[#F6F3EC] transition-colors hover:bg-[#843C22] sm:px-11 lg:px-12"
            >
              <div>
                <span className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#F6F3EC]/80">
                  Tisch reservieren &amp; Abholung
                </span>
                <span className="mt-1 block font-serif text-3xl font-light tracking-[-0.01em] sm:text-[2.1rem]">
                  {RESTAURANT.phoneDisplay}
                </span>
              </div>
              <ArrowRight className="h-6 w-6 transition-transform duration-300 group-hover:translate-x-2" />
            </a>
          </div>

          {/* Right Full-Height Sunlit Photography with Overlapping Parallax Brass Bell */}
          <div className="relative bg-[#DDD6C8] lg:col-span-7">
            <img
              src="./images/hero-main.jpg"
              alt="Sonniger Fensterplatz mit Modellschiff und roten Rosen im Schmuggler"
              className="h-full min-h-[380px] w-full object-cover lg:min-h-[680px]"
              loading="lazy"
            />

            {/* Tactile parallax detail frame */}
            <motion.div
              style={{ y: insetY }}
              className="hidden w-[38%] border-[10px] border-[#ECE7DD] bg-[#ECE7DD] shadow-[0_24px_60px_rgba(27,25,23,0.22)] lg:absolute lg:-bottom-10 lg:right-8 lg:block"
            >
              <img
                src="./images/interior-bell.jpg"
                alt="Messing-Schiffsglocke am Fenster"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
