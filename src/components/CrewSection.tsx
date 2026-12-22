import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CREW_MEMBERS, GUEST_REVIEWS } from '../data/restaurantData';

export function CrewSection() {
  const [activeReview, setActiveReview] = useState(0);
  const currentReview = GUEST_REVIEWS[activeReview];

  return (
    <section id="mannschaft" className="bg-[#10293D] py-20 text-[#F6F3EC] sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Crew Intro */}
        <div className="grid items-end gap-8 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-[#E4B88E]">
              Die Mannschaft
            </p>
            <h2 className="mt-2 font-serif text-5xl font-light tracking-[-0.02em] text-[#F6F3EC] sm:text-6xl">
              An Deck &amp; in der Kombüse
            </h2>
          </div>
          <p className="text-[15px] leading-relaxed text-[#F6F3EC]/72 lg:col-span-5">
            In allen Bereichen unseres Hauses finden sich Anklänge an die Seefahrt — Grund genug,
            auch unsere Mannschaft ganz traditionell in nautischer Sprache vorzustellen.
          </p>
        </div>

        {/* Crew Portraits — Warm Editorial Film Treatment blooming to Full Color on Hover */}
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 sm:gap-x-7 lg:grid-cols-4">
          {CREW_MEMBERS.map((member) => (
            <figure key={member.name} className="group">
              <div className="overflow-hidden bg-[#183852]">
                <img
                  src={member.image}
                  alt={`${member.name} — ${member.nauticalRank}`}
                  className="aspect-[3/4] w-full object-cover object-top saturate-[0.82] contrast-[1.03] transition duration-500 ease-out group-hover:scale-[1.03] group-hover:saturate-100"
                  loading="lazy"
                />
              </div>
              <figcaption className="mt-3.5">
                <h3 className="font-serif text-[23px] font-light leading-tight text-[#F6F3EC]">
                  {member.name}
                </h3>
                <p className="mt-0.5 font-serif text-[14px] italic text-[#E4B88E]">
                  {member.nauticalRank}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Integrated Curated Guest Voice Feature — Warm Magazine Pull-Quote */}
        <div className="mt-24 border-t border-[#F6F3EC]/15 pt-16 sm:mt-28 sm:pt-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-[#E4B88E]">
              Stimmen unserer Gäste
            </p>

            <div className="mt-7 min-h-[168px] flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={currentReview.author}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="font-serif text-3xl font-light italic leading-snug text-[#F6F3EC] sm:text-4xl">
                    „{currentReview.quote}“
                  </p>
                  <footer className="mt-5 text-[13px] tracking-[0.06em] text-[#F6F3EC]/65">
                    {currentReview.author} · {currentReview.title.replace(/[„“]/g, '')}
                  </footer>
                </motion.blockquote>
              </AnimatePresence>
            </div>

            {/* Quiet Guest Selector */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
              {GUEST_REVIEWS.map((r, i) => (
                <button
                  key={r.author}
                  type="button"
                  onClick={() => setActiveReview(i)}
                  className={`pb-1 text-[13px] transition cursor-pointer ${
                    activeReview === i
                      ? 'border-b border-[#E4B88E] text-[#F6F3EC]'
                      : 'text-[#F6F3EC]/45 hover:text-[#F6F3EC]/80'
                  }`}
                >
                  {r.author}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
