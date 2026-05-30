import React from "react";
import * as Icons from "lucide-react";
import { OCCASIONS_DATA } from "../data";

interface ExperienceProps {
  onViewGalleryClick: () => void;
}

const getOccasionIcon = (name: string) => {
  const IconComponent = (Icons as any)[name];
  if (IconComponent) {
    return <IconComponent className="text-saffron w-8 h-8 stroke-[1.5]" />;
  }
  return <Icons.Gift className="text-saffron w-8 h-8 stroke-[1.5]" />;
};

export default function Experience({ onViewGalleryClick }: ExperienceProps) {
  return (
    <section
      id="experience-section"
      className="bg-white py-24 px-4 sm:px-6 lg:px-8 text-charcoal relative"
      style={{
        backgroundImage: `repeating-linear-gradient(45deg, rgba(212,112,10,0.01) 0px, rgba(212,112,10,0.01) 2px, transparent 2px, transparent 15px)`,
      }}
    >
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 text-left">
          <div>
            <span className="font-sans text-xs tracking-[0.25em] font-bold text-saffron uppercase mb-3 block">
              THE EXPERIENCE
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-charcoal tracking-tight leading-tight">
              A Weekend That <br />
              Becomes a Lifelong Memory.
            </h2>
          </div>
          <button
            onClick={onViewGalleryClick}
            className="self-start md:self-end px-6 py-3.5 bg-transparent border-2 border-honey/40 hover:border-saffron text-honey hover:text-white hover:bg-saffron/10 font-sans text-xs font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer focus:outline-none"
            id="experience-gallery-link"
          >
            Explore Full Gallery Page
          </button>
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20" id="experience-bento-grid">
          {/* Card 1: Large Card (Spans 2 rows on left) */}
          <div
            className="md:col-span-2 md:row-span-2 relative aspect-[4/3] md:aspect-auto rounded-3xl overflow-hidden group cursor-pointer border border-honey/10 hover:border-saffron/50 transition-all duration-350"
            onClick={onViewGalleryClick}
          >
            <img
              src="/images/bento-pool-twilight.jpg"
              alt="Pool and gazebo at twilight"
              className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
            {/* Hover overlay & labels */}
            <div className="absolute inset-0 bg-saffron/0 group-hover:bg-saffron/15 transition-all duration-300"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 flex flex-col justify-between p-6 sm:p-8">
              <span className="self-end bg-saffron text-white text-[10px] font-sans font-bold uppercase tracking-widest py-1.5 px-3 rounded-full">
                Featured Space
              </span>
              <div className="text-left">
                <p className="font-sans text-honey text-xs sm:text-sm font-semibold tracking-wider uppercase mb-1">
                  OUTDOOR RETREAT
                </p>
                <h3 className="font-display text-xl sm:text-3xl font-bold text-white leading-tight">
                  Twilight Reflections at our Open-air Gazebo Pool
                </h3>
              </div>
            </div>
          </div>

          {/* Card 2: Medium Top Right Card */}
          <div
            className="relative aspect-[4/3] md:aspect-auto rounded-3xl overflow-hidden group cursor-pointer border border-honey/10 hover:border-saffron/50 transition-all duration-350"
            onClick={onViewGalleryClick}
          >
            <img
              src="/images/bento-master-suite.jpg"
              alt="Master bedroom interior"
              className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-saffron/0 group-hover:bg-saffron/15 transition-all duration-300"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6 text-left">
              <p className="font-sans text-honey text-xs font-semibold tracking-wider uppercase mb-1">
                FIRST FLOOR
              </p>
              <h3 className="font-display text-lg font-bold text-white leading-tight">
                An Opulent Sunlit Master Suite
              </h3>
            </div>
          </div>

          {/* Card 3: Small Bottom Center Card */}
          <div
            className="relative aspect-[4/3] md:aspect-auto rounded-3xl overflow-hidden group cursor-pointer border border-honey/10 hover:border-saffron/50 transition-all duration-350"
            onClick={onViewGalleryClick}
          >
            <img
              src="/images/bento-kitchen-dining.jpg"
              alt="Villa kitchen dining"
              className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-saffron/0 group-hover:bg-saffron/15 transition-all duration-300"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6 text-left">
              <p className="font-sans text-honey text-xs font-semibold tracking-wider uppercase mb-1">
                LIVING ROOM
              </p>
              <h3 className="font-display text-lg font-bold text-white leading-tight">
                Fully Sourced Cooking & Dining Bays
              </h3>
            </div>
          </div>

          {/* Card 4: Medium Bottom Right Card */}
          <div
            className="relative aspect-[4/3] md:col-span-1 md:row-span-1 rounded-3xl overflow-hidden group cursor-pointer border border-honey/10 hover:border-saffron/50 transition-all duration-350"
            onClick={onViewGalleryClick}
          >
            <img
              src="/images/bento-pool-party.jpg"
              alt="Group celebrations shot"
              className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-saffron/0 group-hover:bg-saffron/15 transition-all duration-300"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6 text-left">
              <p className="font-sans text-honey text-xs font-semibold tracking-wider uppercase mb-1">
                SOCIAL HUB
              </p>
              <h3 className="font-display text-lg font-bold text-white leading-tight">
                Private Pool Party Gatherings
              </h3>
            </div>
          </div>
        </div>

        {/* Occasions Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left mt-16" id="experience-occasions-grid">
          {OCCASIONS_DATA.map((occ) => (
            <div
              key={occ.id}
              className="bg-softbg border border-honey/25 border-t-4 border-t-saffron rounded-2xl p-8 shadow-sm flex flex-col items-start hover:translate-y-[-4px] hover:border-honey/55 transition-all duration-300 group"
              id={`occasion-card-${occ.id}`}
            >
              <div className="bg-saffron/10 p-4 rounded-xl mb-6 group-hover:scale-110 transition-transform">
                {getOccasionIcon(occ.iconName)}
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-charcoal mb-3">
                {occ.title}
              </h3>
              <p className="font-sans text-charcoal/85 text-xs sm:text-sm leading-relaxed font-light">
                {occ.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
