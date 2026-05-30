import React, { useState } from "react";
import * as Icons from "lucide-react";
import { AMENITIES_DATA } from "../data";

// Type-safe lookup for Lucide dynamically imported components
const getIcon = (name: string) => {
  const IconComponent = (Icons as any)[name];
  if (IconComponent) {
    return <IconComponent className="text-saffron w-9 h-9 stroke-[1.5]" />;
  }
  return <Icons.Sparkles className="text-saffron w-9 h-9 stroke-[1.5]" />;
};

export default function Amenities() {
  const [showAllMobile, setShowAllMobile] = useState(false);

  return (
    <section
      id="amenities-section"
      className="bg-white py-24 px-4 sm:px-6 lg:px-8 text-charcoal relative z-10 border-b border-honey/15"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl text-left">
            <span className="font-sans text-xs tracking-[0.25em] font-bold text-saffron uppercase mb-3 block">
              EVERYTHING YOU NEED
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight leading-tight text-charcoal animate-fade-in">
              Thoughtfully Stocked. <br />
              Impeccably Maintained.
            </h2>
          </div>
          <p className="font-sans text-charcoal/70 text-left text-sm md:text-base max-w-sm font-light leading-relaxed">
            From filtered dual-replenished mineral reserves to a heavy-duty audio gazebo, we treat security and relaxation with resort rigor.
          </p>
        </div>

        {/* Amenity Tiles Grid */}
        {/* On mobile, we slice the amenities up based on showAllMobile status. On desktop (md:), we display all */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6" id="amenities-tiles-grid">
          {AMENITIES_DATA.map((amenity, idx) => {
            const isHiddenOnMobile = !showAllMobile && idx >= 6;
            return (
              <div
                key={amenity.id}
                className={`bg-softbg border border-honey/25 rounded-2xl p-6 flex flex-col items-center text-center transition-all duration-300 hover:bg-white hover:border-honey/60 hover:scale-[1.03] shadow-sm hover:shadow ${
                  isHiddenOnMobile ? "hidden md:flex" : "flex"
                }`}
                id={`amenity-tile-${amenity.id}`}
              >
                {/* Dynamically Resolved Icon */}
                <div className="mb-4 transform transition-transform group-hover:scale-110">
                  {getIcon(amenity.iconName)}
                </div>
                
                {/* Labels */}
                <h3 className="font-sans font-bold text-sm sm:text-base text-charcoal tracking-wide mb-1">
                  {amenity.label}
                </h3>
                <p className="font-sans text-xs text-charcoal/60">
                  {amenity.subLabel}
                </p>
              </div>
            );
          })}
        </div>

        {/* Mobile Toggle Button */}
        <div className="flex md:hidden justify-center mt-8">
          <button
            onClick={() => setShowAllMobile(!showAllMobile)}
            className="px-6 py-3 border border-saffron text-saffron font-sans text-xs font-bold uppercase tracking-wider rounded-lg hover:bg-saffron hover:text-white transition-all cursor-pointer focus:outline-none"
            id="mobile-amenities-toggle"
          >
            {showAllMobile ? "Show Less Amenities" : "Show All 12 Amenities"}
          </button>
        </div>

        {/* Section End: Premium Exclusivity Highlights bar */}
        <div
          className="mt-16 bg-gradient-to-r from-burnt to-saffron rounded-2xl py-5 px-6 sm:px-12 text-center text-white shadow-xl flex items-center justify-center gap-3 border border-honey/25 animate-[pulse_3s_infinite]"
          id="exclusivity-highlight-bar"
        >
          <span className="text-xl sm:text-2xl" role="img" aria-label="Villa icon">🏡</span>
          <span className="font-sans text-sm sm:text-lg font-bold tracking-wide">
            Whole villa exclusively yours — no shared spaces, no owners, no strangers.
          </span>
        </div>

      </div>
    </section>
  );
}
