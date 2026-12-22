import { CREW_MEMBERS } from '../data/restaurantData';

export function CrewSection() {
  return (
    <section id="mannschaft" className="bg-[#0B1319] py-20 text-[#FAFAF8] sm:py-28">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="grid items-end gap-8 border-b border-[#FAFAF8]/12 pb-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="font-mono-meta text-[#FAFAF8]/45">03 / Die Mannschaft</span>
            <h2 className="mt-3 font-serif text-5xl leading-[1.0] tracking-[-0.02em] text-[#FAFAF8] sm:text-6xl">
              An Deck &amp; in der Kombüse
            </h2>
          </div>
          <div className="flex items-end justify-between gap-6 lg:col-span-5">
            <p className="max-w-sm text-[14.5px] leading-relaxed text-[#FAFAF8]/68">
              In allen Bereichen unseres Hauses finden sich Anklänge an die Seefahrt — deshalb
              stellen wir unsere Mannschaft traditionell in nautischer Sprache vor.
            </p>
            <img
              src="./images/house-sketch-white.png"
              alt="Zeichnung Restaurant Schmuggler"
              className="hidden h-14 w-auto shrink-0 object-contain opacity-70 sm:block"
              loading="lazy"
            />
          </div>
        </div>

        {/* Clean Portrait Grid — Zero Overlays on Photos */}
        <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-10 sm:gap-x-7 lg:grid-cols-4">
          {CREW_MEMBERS.map((member) => (
            <figure key={member.name} className="group">
              <div className="overflow-hidden bg-[#162028]">
                <img
                  src={member.image}
                  alt={`${member.name} — ${member.nauticalRank}`}
                  className="aspect-[3/4] w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                  loading="lazy"
                />
              </div>
              <figcaption className="mt-3.5 flex flex-col gap-0.5 border-t border-[#FAFAF8]/12 pt-3">
                <span className="font-serif text-2xl leading-tight text-[#FAFAF8]">
                  {member.name}
                </span>
                <span className="font-mono-meta text-[#FAFAF8]/50">
                  {member.nauticalRank}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
