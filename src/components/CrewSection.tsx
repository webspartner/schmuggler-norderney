import { Anchor } from 'lucide-react';
import { CREW_MEMBERS } from '../data/restaurantData';

export function CrewSection() {
  return (
    <section id="mannschaft" className="bg-[#EFEAE0] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#966D34]">
              <Anchor className="h-3.5 w-3.5" />
              <span>Die Mannschaft</span>
            </div>
            <h2 className="mt-3 font-serif text-4xl font-semibold text-[#0F2438] sm:text-5xl">
              An Deck &amp; in der Kombüse
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#4C5A68] sm:text-base">
            In allen Bereichen unseres Hauses finden sich liebevolle Anklänge an die Seefahrt — Grund
            genug, auch unsere Mannschaft ganz traditionell in nautischer Sprache vorzustellen.
          </p>
        </div>

        {/* Crew Grid */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CREW_MEMBERS.map((member) => (
            <figure
              key={member.name}
              className="group overflow-hidden rounded-2xl border border-[#0F2438]/10 bg-[#FAF8F4] shadow-[0_12px_30px_rgba(15,36,56,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(15,36,56,0.14)]"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-[#16314A]">
                <img
                  src={member.image}
                  alt={`${member.name} — ${member.nauticalRank} im Restaurant Schmuggler`}
                  className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.04]"
                  loading="lazy"
                />
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#091724]/85 via-[#091724]/30 to-transparent" />
                <span className="absolute bottom-3.5 left-4 rounded-full border border-[#D4A866]/45 bg-[#091724]/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E7C996] backdrop-blur-sm">
                  {member.nauticalRank}
                </span>
              </div>
              <figcaption className="px-5 py-4">
                <h3 className="font-serif text-2xl font-semibold text-[#0F2438] leading-tight">
                  {member.name}
                </h3>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
