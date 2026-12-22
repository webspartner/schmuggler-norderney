import { Quote, Star } from 'lucide-react';
import { GUEST_REVIEWS } from '../data/restaurantData';

export function ReviewsSection() {
  return (
    <section className="border-y border-[#0F2438]/10 bg-[#FAF8F4] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-1 text-[#B88B4A]">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-current" />
            ))}
          </div>
          <h2 className="mt-3 font-serif text-4xl font-semibold text-[#0F2438] sm:text-5xl">
            Das sagen unsere Gäste
          </h2>
          <p className="mt-3 text-sm text-[#4C5A68] sm:text-base">
            Stammgäste seit Jahrzehnten und Urlauber, die gerne wiederkommen — ehrliche Stimmen aus
            unserem Gastraum.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {GUEST_REVIEWS.map((review) => (
            <blockquote
              key={review.author}
              className="flex flex-col justify-between rounded-2xl border border-[#0F2438]/10 bg-[#F7F4EE] p-6 shadow-[0_8px_24px_rgba(15,36,56,0.05)]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5 text-[#B88B4A]" aria-label={`${review.rating} von 5 Sternen`}>
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <Quote className="h-5 w-5 text-[#B88B4A]/45" />
                </div>

                <h3 className="mt-4 font-serif text-xl font-semibold text-[#0F2438]">
                  {review.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4C5A68]">
                  {review.quote}
                </p>
              </div>

              <footer className="mt-6 border-t border-[#0F2438]/10 pt-4">
                <cite className="not-italic text-xs font-semibold uppercase tracking-[0.16em] text-[#0F2438]">
                  {review.author}
                </cite>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
