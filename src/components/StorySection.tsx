import { RESTAURANT } from '../data/restaurantData';

export function StorySection() {
  return (
    <section id="haus" className="border-t border-[#0B1319]/10 bg-[#F2F1ED] py-20 sm:py-28">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Index & Editorial Quote */}
          <div className="lg:col-span-5">
            <span className="font-mono-meta text-[#0B1319]/50">01 / Das Haus</span>
            <h2 className="mt-4 font-serif text-4xl leading-[1.04] tracking-[-0.02em] text-[#0B1319] sm:text-5xl lg:text-[3.4rem]">
              Manche Gäste kamen einst auf dem Arm — und kommen heute mit der eigenen Familie.
            </h2>

            <div className="mt-8 space-y-4 text-[15px] leading-relaxed text-[#0B1319]/72">
              <p>
                Seit {RESTAURANT.foundedYear} steht der Schmuggler in der Norderneyer
                Nordhelmsiedlung für Beständigkeit ohne Schnörkel. Während Trends kommen und gehen,
                bleibt bei uns entscheidend, was auf dem Teller liegt: frischer Fisch aus der
                Nordsee, sauber gebratene Steaks und gutbürgerliche Klassiker.
              </p>
              <p>
                Hinter dieser Kontinuität steht eine eingespielte Mannschaft, die das Haus mit
                Ruhe, Herzlichkeit und Stolz führt — abends im holzvertäfelten Gastraum genauso wie
                im Sommer auf unserer geschützten Terrasse.
              </p>
            </div>

            {/* Minimal Metric Hairlines */}
            <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-[#0B1319]/12 pt-6">
              <div>
                <dt className="font-mono-meta text-[#0B1319]/50">Seit</dt>
                <dd className="mt-1 font-serif text-3xl text-[#0B1319]">1973</dd>
              </div>
              <div>
                <dt className="font-mono-meta text-[#0B1319]/50">Jahre</dt>
                <dd className="mt-1 font-serif text-3xl text-[#0B1319]">53</dd>
              </div>
              <div>
                <dt className="font-mono-meta text-[#0B1319]/50">Küche</dt>
                <dd className="mt-1 font-serif text-3xl text-[#0B1319]">Frisch</dd>
              </div>
            </dl>
          </div>

          {/* Right Editorial Photography Diptych — Clean, Sharp, Unobstructed */}
          <div className="grid gap-6 sm:grid-cols-12 lg:col-span-7">
            <figure className="sm:col-span-7">
              <div className="overflow-hidden bg-[#E5E3DD]">
                <img
                  src="./images/interior-bell.jpg"
                  alt="Messing-Schiffsglocke am Fensterplatz im Restaurant Schmuggler"
                  className="aspect-[4/5] w-full object-cover"
                  loading="lazy"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between font-mono-meta text-[#0B1319]/55">
                <span>Fig. 01 — Schiffsglocke am Fenster</span>
                <span>53°42′N</span>
              </figcaption>
            </figure>

            <div className="flex flex-col justify-between gap-6 sm:col-span-5">
              <figure>
                <div className="overflow-hidden bg-[#E5E3DD]">
                  <img
                    src="./images/terrace.jpg"
                    alt="Überdachte Außenterrasse des Schmuggler im Birkenweg"
                    className="aspect-[4/3] w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <figcaption className="mt-3 font-mono-meta text-[#0B1319]/55">
                  Fig. 02 — Terrasse im Birkenweg
                </figcaption>
              </figure>

              <figure>
                <div className="overflow-hidden bg-[#E5E3DD]">
                  <img
                    src="./images/hero-main.jpg"
                    alt="Gedeckte Tische und Modellschiff am Fenster"
                    className="aspect-[4/3] w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <figcaption className="mt-3 font-mono-meta text-[#0B1319]/55">
                  Fig. 03 — Gastraum &amp; Details
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
