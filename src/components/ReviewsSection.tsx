import { GUEST_REVIEWS } from '../data/restaurantData';

export function ReviewsSection() {
  return (
    <section className="border-t border-[#0B1319]/10 bg-[#F2F1ED] py-20 sm:py-24">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-baseline justify-between gap-4 pb-8">
          <span className="font-mono-meta text-[#0B1319]/50">05 / Gästestimmen</span>
          <span className="font-mono-meta text-[#0B1319]/50">Stammgäste &amp; Inselurlauber</span>
        </div>

        <div className="grid grid-cols-1 divide-y divide-[#0B1319]/10 border-y border-[#0B1319]/10 md:grid-cols-2 md:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {GUEST_REVIEWS.map((review) => (
            <blockquote
              key={review.author}
              className="flex flex-col justify-between py-7 md:px-6 lg:first:pl-0 lg:last:pr-0"
            >
              <div>
                <h3 className="font-serif text-2xl leading-snug text-[#0B1319]">
                  {review.title}
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-[#0B1319]/68">
                  {review.quote}
                </p>
              </div>
              <footer className="mt-6">
                <cite className="font-mono-meta not-italic text-[#0B1319]/55">
                  — {review.author}
                </cite>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
