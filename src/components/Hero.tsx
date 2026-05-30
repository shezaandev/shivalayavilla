import React from "react";
import { MessageSquare, ArrowRight, Star, Users, Flame } from "lucide-react";
import { VILLA_METADATA } from "../data";

interface HeroProps {
  onExploreClick: () => void;
  onBookClick: () => void;
}

export default function Hero({ onExploreClick, onBookClick }: HeroProps) {
  // Deep encoded message for WhatsApp direct enquiry
  const waMessage = encodeURIComponent(
    "Hello Shivalaya Villa!\nI'd like to enquire about booking availability.\nPlease let me know the rates and calendar for our group."
  );
  const whatsappUrl = `https://wa.me/${VILLA_METADATA.whatsappPhone}?text=${waMessage}`;

  return (
    <div
      id="hero-section"
      className="relative h-[100vh] min-h-[600px] w-full overflow-hidden bg-charcoal flex items-center"
    >
      {/* Cinematic Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-background.jpg"
          alt="Shivalaya Villa Lonavala Exterior Pool"
          className="w-full h-full object-cover object-center scale-105 select-none"
          referrerPolicy="no-referrer"
        />
        {/* Cinematic Dual Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-charcoal/90 via-charcoal/50 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/40 to-transparent"></div>
      </div>

      {/* Floating Scarcity Badge (Top Right) */}
      <div className="absolute top-28 right-4 md:right-12 z-20 hidden sm:block">
        <div className="bg-saffron text-white px-4 py-2 rounded-full text-xs font-bold font-sans tracking-widest shadow-lg animate-gentle-float flex items-center gap-1.5 border border-honey/20">
          <span className="w-2 h-2 rounded-full bg-white animate-ping"></span>
          <span>BEST RATE: BOOK DIRECT</span>
        </div>
      </div>

      {/* Hero Core Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-12 text-left">
        <div className="max-w-3xl">
          {/* Small Label */}
          <p className="font-sans text-xs sm:text-sm font-semibold tracking-[0.35em] text-honey uppercase mb-3 animate-[fadeIn_0.5s_ease-out]">
            LONAVALA · MAHARASHTRA
          </p>

          {/* Main Headline */}
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold text-white tracking-tight leading-[1.1] mb-6">
            <span className="block opacity-0 animate-[slideUp_0.8s_ease-out_0.1s_forwards]">Where <span className="text-saffron italic">Celebrations</span></span>
            <span className="block opacity-0 animate-[slideUp_0.8s_ease-out_0.25s_forwards]">Find Their Home.</span>
          </h1>

          {/* Subline */}
          <p className="font-cormorant italic text-lg sm:text-2xl text-cream/90 mb-8 opacity-0 animate-[slideUp_0.8s_ease-out_0.4s_forwards] max-w-2xl leading-relaxed">
            5 BHK Private Villa · Exclusive Pool · 12–16 Guests · Gated Retreat
          </p>

          {/* CTA Group */}
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center mb-16 opacity-0 animate-[slideUp_0.8s_ease-out_0.55s_forwards]">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-saffron hover:bg-burnt text-white text-sm font-bold uppercase tracking-wider rounded-lg transition-all duration-300 flex items-center justify-center gap-3 shadow-lg shadow-saffron/20 animate-gentle-shake"
              id="hero-wa-cta"
            >
              <MessageSquare size={16} fill="currentColor" />
              <span>Book on WhatsApp</span>
            </a>
            
            <button
              onClick={onExploreClick}
              className="w-full sm:w-auto px-8 py-4 border-2 border-cream/50 hover:border-honey hover:bg-white/10 text-white hover:text-honey text-sm font-bold uppercase tracking-wider rounded-lg transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              id="hero-explore-cta"
            >
              <span>Explore Villa</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </div>

      {/* Floating Bottom Stats Strip */}
      <div className="absolute bottom-8 left-4 right-4 md:left-8 md:right-8 z-20 flex justify-center">
        <div className="w-full max-w-3xl bg-charcoal/70 backdrop-blur-md rounded-2xl md:rounded-full border border-honey/20 py-4 px-6 md:px-10 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0">
          <div className="flex items-center gap-2">
            <Star className="text-saffron fill-saffron" size={16} />
            <span className="font-sans text-xs md:text-sm font-medium text-cream tracking-wide">
              <strong className="text-white text-base">4.3★</strong> Guest Rating
            </span>
          </div>

          <div className="hidden md:block w-[1px] h-6 bg-honey/30"></div>

          <div className="flex items-center gap-2">
            <span className="text-xs bg-saffron/20 text-honey px-2.5 py-0.5 rounded font-sans uppercase font-bold tracking-wider">
              Rates
            </span>
            <span className="font-sans text-xs md:text-sm text-cream tracking-wide">
              Starting <strong className="text-saffron text-lg font-display">₹9,000</strong> / night
            </span>
          </div>

          <div className="hidden md:block w-[1px] h-6 bg-honey/30"></div>

          <div className="flex items-center gap-2">
            <Users className="text-honey" size={16} />
            <span className="font-sans text-xs md:text-sm text-cream tracking-wide">
              Capacity: <strong className="text-white">12–16 guests</strong> max
            </span>
          </div>
        </div>
      </div>

      {/* Sub-animation keyframes injected programmatically to support vanilla transitions */}
      <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </div>
  );
}
