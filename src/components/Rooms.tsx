import React, { useState, useRef } from "react";
import { Check, X, Info, ChevronRight, ChevronLeft } from "lucide-react";
import { ROOMS_DATA } from "../data";
import { Room } from "../types";

export default function Rooms() {
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -340, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 340, behavior: "smooth" });
    }
  };

  return (
    <section
      id="rooms-section"
      className="bg-[#FCFAFA] py-24 px-4 sm:px-6 lg:px-8 text-charcoal relative overflow-hidden"
    >
      {/* Decorative subtle ambient lights */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-saffron/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-honey/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-left mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="font-sans text-xs tracking-[0.25em] font-medium text-saffron uppercase mb-3 block">
              THE SPACES
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-charcoal tracking-tight leading-tight">
              Five Rooms. One Story. <br />
              Every Luxury Hand-delivered.
            </h2>
          </div>
          <p className="font-sans text-charcoal/70 text-sm max-w-sm font-light leading-relaxed">
            Click any suite below to explore bespoke configurations, attachments, and unique amenities configured specially for multi-generation families.
          </p>
        </div>

        {/* Desktop Controls (hidden on non-touch screens unless needed, handy for custom overflow) */}
        <div className="flex md:hidden justify-end gap-2 mb-4">
          <button
            onClick={scrollLeft}
            className="p-2 border border-honey/30 rounded-full hover:bg-honey/10 text-honey cursor-pointer"
            aria-label="Scroll Left"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={scrollRight}
            className="p-2 border border-honey/30 rounded-full hover:bg-honey/10 text-honey cursor-pointer"
            aria-label="Scroll Right"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Room cards slider wrap */}
        <div
          ref={scrollContainerRef}
          className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 overflow-x-auto pb-8 snap-x snap-mandatory scroll-smooth no-scrollbar"
          style={{ scrollbarWidth: "none" }}
        >
          {ROOMS_DATA.map((room) => (
            <div
              key={room.id}
              onClick={() => setSelectedRoom(room)}
              className="min-w-[300px] sm:min-w-[340px] md:min-w-0 snap-center bg-white border border-honey/30 rounded-2xl overflow-hidden group cursor-pointer hover:border-saffron hover:translate-y-[-4px] transition-all duration-350 shadow"
              id={`room-card-${room.id}`}
            >
              {/* Card Image section */}
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                
                {/* Custom Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/8 w-full h-full"></div>

                {/* Corner Floor/Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="font-sans text-[10px] font-bold tracking-wider text-white bg-saffron py-1.5 px-3 rounded-full uppercase shadow">
                    {room.badge}
                  </span>
                </div>

                {/* Tap to inspect hover badge */}
                <div className="absolute inset-0 bg-charcoal/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="bg-white/95 text-charcoal px-4 py-2 rounded-lg text-xs font-sans font-bold flex items-center gap-2 shadow-lg scale-95 group-hover:scale-100 transition-transform">
                    <Info size={14} className="text-saffron" />
                    <span>View Full Details</span>
                  </span>
                </div>
              </div>

              {/* Card Details panel */}
              <div className="p-6 text-left">
                <h3 className="font-cormorant italic text-2xl text-burnt font-bold mb-4 leading-tight">
                  {room.name}
                </h3>
                
                {/* List features (cut to first 3 elements on card to preserve spacing symmetry) */}
                <ul className="space-y-2.5 mb-2">
                  {room.features.slice(0, 3).map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-charcoal/85 font-sans text-xs sm:text-sm">
                      <span className="flex-shrink-0 w-4 h-4 rounded-full bg-saffron/10 flex items-center justify-center mt-0.5">
                        <Check size={9} className="text-saffron" />
                      </span>
                      <span className="line-clamp-1">{feat}</span>
                    </li>
                  ))}
                  {room.features.length > 3 && (
                    <li className="font-sans text-[11px] text-saffron font-semibold tracking-wide pl-7 mt-1">
                      + {room.features.length - 3} more tailored details
                    </li>
                  )}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Centered Pull Quote */}
        <div className="mt-16 text-center border-t border-honey/30 pt-12">
          <p className="font-cormorant italic text-2xl sm:text-3xl text-burnt max-w-3xl mx-auto leading-relaxed">
            "Every corner of Shivalaya is designed to make you never want to leave. From misty viewpoints to automated massage therapists, it's an environment of deep celebration."
          </p>
        </div>

      </div>

      {/* Lightbox / Booking inspector overlay Modal */}
      {selectedRoom && (
        <div
          className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedRoom(null)}
          id="room-modal-overlay"
        >
          <div
            className="bg-white border border-honey/30 rounded-3xl overflow-hidden w-full max-w-3xl animate-[fadeIn_0.3s_ease] text-charcoal"
            onClick={(e) => e.stopPropagation()}
            id={`room-modal-content-${selectedRoom.id}`}
          >
            {/* Header / Media */}
            <div className="relative aspect-video w-full">
              <img
                src={selectedRoom.image}
                alt={selectedRoom.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-black/35"></div>
              
              <button
                onClick={() => setSelectedRoom(null)}
                className="absolute top-4 right-4 bg-black/60 p-2.5 rounded-full hover:bg-saffron text-white transition-colors cursor-pointer focus:outline-none"
                aria-label="Close details"
              >
                <X size={18} />
              </button>

              <div className="absolute bottom-6 left-6 text-left">
                <span className="text-[10px] font-sans font-bold tracking-widest text-white bg-saffron py-1 px-2.5 rounded uppercase mr-2 shadow">
                  {selectedRoom.badge}
                </span>
                <h3 className="font-display text-2xl sm:text-4xl font-bold text-white mt-2 drop-shadow">
                  {selectedRoom.name}
                </h3>
              </div>
            </div>

            {/* Modal Explainer panel */}
            <div className="p-6 sm:p-8 text-left grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8">
              <div className="md:col-span-7">
                <h4 className="font-sans font-semibold text-saffron uppercase tracking-wider text-xs mb-3">
                  ROOM OVERVIEW & EXPERIENCE
                </h4>
                <p className="font-sans text-sm sm:text-base text-charcoal/80 leading-relaxed mb-6">
                  {selectedRoom.description}
                </p>
                <button
                  onClick={() => {
                    setSelectedRoom(null);
                    setTimeout(() => {
                      const el = document.getElementById("booking-section");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }, 200);
                  }}
                  className="px-6 py-3 bg-saffron hover:bg-burnt text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors inline-block cursor-pointer focus:outline-none"
                >
                  Book with this room
                </button>
              </div>

              <div className="md:col-span-5 bg-softbg p-5 rounded-2xl border border-honey/30">
                <h4 className="font-sans font-semibold text-saffron uppercase tracking-wider text-xs mb-4">
                  PREMIUM SPECIFICATIONS
                </h4>
                <ul className="space-y-3">
                  {selectedRoom.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-charcoal/90 font-sans text-xs sm:text-sm">
                      <span className="flex-shrink-0 w-4.5 h-4.5 rounded-full bg-saffron/10 flex items-center justify-center mt-0.5">
                        <Check size={11} className="text-saffron" />
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
