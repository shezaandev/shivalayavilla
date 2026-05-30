import React, { useRef } from "react";
import { Star, ChevronLeft, ChevronRight, MessageCircle } from "lucide-react";
import { REVIEWS_DATA } from "../data";

export default function Reviews() {
  const carouselRef = useRef<HTMLDivElement>(null);

  const handleScrollRight = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: 320, behavior: "smooth" });
    }
  };

  const handleScrollLeft = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: -320, behavior: "smooth" });
    }
  };

  return (
    <section
      id="reviews-section"
      className="bg-[#FCFAFA] py-24 px-4 sm:px-6 lg:px-8 text-charcoal relative border-b border-honey/15"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <span className="font-sans text-xs tracking-[0.25em] font-bold text-saffron uppercase mb-3 block">
            GUEST LOVE
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight mb-4 text-charcoal">
            4.3 ★ — Guests Can't <br />Stop Talking.
          </h2>
          <p className="font-sans text-charcoal/70 text-sm sm:text-base font-light">
            Verified host feedback aggregated from MakeMyTrip & Goibibo platforms · 18+ direct guest stays
          </p>
        </div>

        {/* Swipe Guides Content */}
        <div className="flex justify-between items-center mb-6 max-w-5xl mx-auto">
          <span className="font-sans text-xs text-charcoal/65 flex items-center gap-1.5 md:hidden">
            <MessageCircle size={14} className="text-saffron" />
            <span>Swipe left/right to browse stay details</span>
          </span>
          <span className="hidden md:block"></span>

          {/* Quick Nav handles */}
          <div className="flex gap-2">
            <button
              onClick={handleScrollLeft}
              className="p-2 border border-honey/35 hover:bg-saffron text-saffron hover:text-white rounded-full cursor-pointer transition-all duration-300"
              aria-label="Previous review"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={handleScrollRight}
              className="p-2 border border-honey/35 hover:bg-saffron text-saffron hover:text-white rounded-full cursor-pointer transition-all duration-300"
              aria-label="Next review"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Double row Carousel list */}
        <div
          ref={carouselRef}
          className="flex gap-6 overflow-x-auto pb-10 snap-x snap-mandatory scroll-smooth no-scrollbar max-w-5xl mx-auto"
          style={{ scrollbarWidth: "none" }}
        >
          {REVIEWS_DATA.map((review) => (
            <div
              key={review.id}
              className="min-w-[280px] sm:min-w-[320px] max-w-[340px] snap-center bg-white border border-honey/30 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow hover:border-saffron transition-all duration-300 relative text-left"
              id={`review-card-${review.id}`}
            >
              <div>
                {/* SVG Rating Star cluster */}
                <div className="flex items-center gap-1 mb-4" id="review-stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className={
                        i < review.rating ? "text-saffron fill-saffron" : "text-black/5"
                      }
                    />
                  ))}
                </div>

                {/* Editorial Quote */}
                <p className="font-cormorant italic text-base sm:text-[17px] text-charcoal leading-relaxed mb-6 font-medium">
                  "{review.quote}"
                </p>
              </div>

              {/* Guest Profile & OTA Badge */}
              <div className="flex items-center justify-between border-t border-honey/20 pt-4 mt-auto">
                <div className="text-left">
                  <h4 className="font-sans font-bold text-sm text-charcoal leading-none">
                    {review.name}
                  </h4>
                  <span className="font-sans text-[11px] text-charcoal/60 mt-1 block">
                    Stay Date: {review.date}
                  </span>
                </div>
                <span className="font-sans text-[10px] font-medium py-1 px-3 bg-saffron/10 text-saffron rounded-full tracking-wide">
                  {review.source}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Large Aggregate Score display block */}
        <div
          className="mt-16 bg-white border border-honey/35 py-8 px-6 rounded-2xl max-w-md mx-auto text-center shadow-md animate-gentle-float"
          id="aggregate-block"
        >
          <div className="flex items-baseline justify-center gap-1.5">
            <span className="font-display text-6xl sm:text-7xl font-bold text-saffron leading-none">
              4.3
            </span>
            <span className="font-sans text-xl sm:text-2xl text-charcoal/50 leading-none">
              /5
            </span>
          </div>
          
          <div className="flex justify-center gap-1 mt-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={15} className="text-saffron fill-saffron" />
            ))}
          </div>

          <p className="font-sans text-xs sm:text-sm text-charcoal/85 font-semibold mt-4 tracking-wide">
            Consistently rated for hygiene, villa depth & stellar service. <br />
            Based on 18+ verified guest stays across premium platforms.
          </p>
        </div>

      </div>
    </section>
  );
}
