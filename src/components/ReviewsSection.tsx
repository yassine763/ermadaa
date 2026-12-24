import { useState } from 'react';
import { ArrowUpRight, Star, X, Camera } from 'lucide-react';
import { CUSTOMER_REVIEWS, CustomerReview } from '../data/catalog';

export function ReviewsSection() {
  const [selectedReview, setSelectedReview] = useState<CustomerReview | null>(null);

  return (
    <section
      id="avis"
      className="mx-auto max-w-[1260px] px-4 py-16 sm:px-6 md:py-20 lg:px-8"
    >
      <div className="flex flex-col items-center text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C89B2B]">
          Retours authentiques
        </p>
        <h2 className="mt-2 font-serif text-[clamp(2.25rem,3.9vw,3.3rem)] font-normal leading-[1.06] text-[#191816] text-balance">
          Avis de nos clients
        </h2>
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-[13px] text-[#5C554D]">
          <span className="inline-flex items-center gap-0.5 text-[#C89B2B]" aria-label="Note 5 sur 5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-3.5 w-3.5 fill-current" />
            ))}
          </span>
          <span className="font-semibold text-[#191816] tabular-nums">4,9 / 5</span>
          <span aria-hidden="true">·</span>
          <span>Messages vérifiés reçus après livraison en Tunisie</span>
        </div>
      </div>

      {/* Editorial 3-Column Reviews Grid */}
      <div className="mt-11 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {CUSTOMER_REVIEWS.map((review) => (
          <article
            key={review.id}
            className="flex flex-col justify-between rounded-[22px] border border-[#EAE1D7] bg-[#FBF7F2] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D4B883] hover:shadow-[0_12px_28px_rgba(32,24,14,0.06)]"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-0.5 text-[#C89B2B]" aria-label="5 étoiles">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                {review.hasCustomerPhoto && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#7A6F63]">
                    <Camera className="h-3 w-3" />
                    <span>Photo client</span>
                  </span>
                )}
              </div>

              <p className="mt-4 font-serif text-[20px] leading-[1.35] text-[#191816]">
                {review.quote}
              </p>

              <p
                dir={review.isArabic ? 'rtl' : 'ltr'}
                className={`mt-3 text-[12px] italic leading-relaxed text-[#7A7167] ${
                  review.isArabic ? 'text-right not-italic font-medium text-[#5C554D]' : ''
                }`}
              >
                “{review.originalMessage}”
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#E9DFD3] pt-4">
              <div>
                <p className="text-[12.5px] font-semibold text-[#191816]">{review.author}</p>
                <p className="text-[11px] text-[#7A7167]">{review.context}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedReview(review)}
                className="inline-flex shrink-0 items-center gap-1 text-[11.5px] font-medium text-[#9C7618] underline decoration-[#D4A537]/50 underline-offset-4 transition-colors hover:text-[#191816] whitespace-nowrap"
              >
                <span>Capture</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Authentic DM Screenshot Lightbox Modal */}
      {selectedReview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[3px]"
          role="dialog"
          aria-modal="true"
          aria-label="Capture originale de l’avis client"
          onClick={() => setSelectedReview(null)}
        >
          <div
            className="relative w-full max-w-md overflow-hidden rounded-[26px] bg-[#FBF8F4] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E7DFD5] px-5 py-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C89B2B]">
                  Preuve authentique
                </p>
                <h3 className="font-serif text-xl font-medium text-[#191816]">
                  {selectedReview.context}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedReview(null)}
                aria-label="Fermer la capture"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#DDD4C9] text-[#191816] hover:bg-[#EFE7DE]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex items-center justify-center bg-[#18181A] p-4">
              <img
                src={selectedReview.screenshot}
                alt={selectedReview.screenshotAlt}
                referrerPolicy="no-referrer"
                className="max-h-[68vh] w-auto rounded-xl object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
