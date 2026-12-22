import { Compass } from 'lucide-react';
import { RESTAURANT } from '../data/restaurantData';

export function StorySection() {
  return (
    <section id="tradition" className="linen-texture relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Photo Composition */}
          <div className="relative lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl shadow-[0_24px_60px_rgba(15,36,56,0.16)]">
              <img
                src="./images/interior-bell.jpg"
                alt="Polierte Messing-Schiffsglocke und liebevoll gedeckter Fensterplatz im Schmuggler"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#091724]/55 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-[#FAF8F4]">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E7C996]">
                    Nordhelmsiedlung
                  </span>
                  <p className="font-serif text-xl italic">Maritimes Zuhause am Meer</p>
                </div>
                <span className="rounded-full border border-[#FAF8F4]/25 bg-[#091724]/60 px-3 py-1 text-[11px] font-medium tracking-wider backdrop-blur-sm">
                  {RESTAURANT.coordinates}
                </span>
              </div>
            </div>

            {/* Secondary Floating Card with Dining Hall & Historic House Sketch */}
            <div className="mt-5 grid grid-cols-2 gap-5">
              <div className="overflow-hidden rounded-xl shadow-md">
                <img
                  src="./images/interior-hall.jpg"
                  alt="Traditioneller Gastraum mit dunklem Holz und Seefahrtsbildern"
                  className="aspect-[3/2] h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-col items-center justify-center rounded-xl bg-[#0F2438] p-5 text-center text-[#FAF8F4] shadow-md">
                <img
                  src="./images/house-sketch-white.png"
                  alt="Zeichnung des Restaurants Schmuggler auf Norderney"
                  className="h-20 w-auto object-contain opacity-95"
                  loading="lazy"
                />
                <span className="mt-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D4A866]">
                  Seit 1973 · Birkenweg 24
                </span>
              </div>
            </div>
          </div>

          {/* Narrative Copy */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#966D34]">
              <Compass className="h-4 w-4" />
              <span>Ein Restaurant mit langer Tradition</span>
            </div>

            <h2 className="mt-4 font-serif text-4xl font-semibold leading-[1.1] text-[#0F2438] sm:text-5xl">
              Über Generationen gewachsen —{' '}
              <span className="italic font-normal text-[#966D34]">seit {RESTAURANT.foundedYear}</span>.
            </h2>

            <div className="mt-7 space-y-5 text-[15.5px] leading-relaxed text-[#4C5A68]">
              <p>
                Viele unserer Gäste besuchen den <strong className="font-semibold text-[#1A232C]">Schmuggler</strong>{' '}
                schon seit Jahrzehnten. Manche von ihnen wurden einst noch von ihren Eltern auf dem Arm
                hereingetragen und kehren heute mit ihrer eigenen Familie zurück — sodass die Kinderstühle
                für unsere jüngsten Gäste niemals verstauben.
              </p>
              <p>
                In einer schnelllebigen Gastronomie erfordert solche Beständigkeit das tägliche Engagement
                der gesamten Mannschaft. Kontinuität, ehrliche Zutaten und echte Gastfreundschaft sind für
                uns keine bloßen Versprechen, sondern gelebte Inselkultur.
              </p>
              <p>
                Auf unserer Karte finden Sie neben einer großen Auswahl gutbürgerlicher Gerichte von Rind,
                Schwein und Geflügel vor allem eines: frische Nordsee-Fischspezialitäten, sorgfältig und
                mit Liebe zubereitet.
              </p>
            </div>

            {/* Heritage Pillars */}
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#0F2438]/12 pt-8">
              <div>
                <div className="font-serif text-3xl font-semibold text-[#0F2438] sm:text-4xl">
                  1973
                </div>
                <div className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-[#7B8894]">
                  Gegründet
                </div>
              </div>
              <div>
                <div className="font-serif text-3xl font-semibold text-[#0F2438] sm:text-4xl">
                  53 Jahre
                </div>
                <div className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-[#7B8894]">
                  Insel-Tradition
                </div>
              </div>
              <div>
                <div className="font-serif text-3xl font-semibold text-[#0F2438] sm:text-4xl">
                  100 %
                </div>
                <div className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-[#7B8894]">
                  Ehrliche Küche
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
