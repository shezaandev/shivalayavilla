import React, { useState } from "react";
import { ArrowLeft, Eye, X, ChevronLeft, ChevronRight, Image as ImageIcon } from "lucide-react";
import { GALLERY_DATA } from "../data";
import { GalleryPhoto } from "../types";

interface GalleryPageProps {
  onBackClick: () => void;
}

type FilterCategory = "all" | "exterior" | "bedrooms" | "dining-living" | "pool-gazebo" | "details";

export default function GalleryPage({ onBackClick }: GalleryPageProps) {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Filter gallery items
  const filteredPhotos = GALLERY_DATA.filter((photo) => {
    if (activeFilter === "all") return true;
    return photo.category === activeFilter;
  });

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    const prevIndex = (lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length;
    setLightboxIndex(prevIndex);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    const nextIndex = (lightboxIndex + 1) % filteredPhotos.length;
    setLightboxIndex(nextIndex);
  };

  const categoriesList: { value: FilterCategory; label: string }[] = [
    { value: "all", label: "All Spaces" },
    { value: "exterior", label: "Exterior" },
    { value: "pool-gazebo", label: "Pool & Gazebo" },
    { value: "bedrooms", label: "Bedrooms" },
    { value: "dining-living", label: "Living & Dining" },
    { value: "details", label: "Details & Ambiance" },
  ];

  return (
    <div className="bg-[#FCFAFA] min-h-screen text-charcoal pt-28 pb-24 px-4 sm:px-6 lg:px-8 relative z-10 select-none">
      {/* Background ambient glowing details */}
      <div className="absolute top-12 left-1/4 w-80 h-80 bg-saffron/5 rounded-full blur-[90px] pointer-events-none"></div>
      <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-honey/5 rounded-full blur-[90px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10 text-left">
        {/* Back Link handle */}
        <button
          onClick={onBackClick}
          className="flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-wider text-saffron hover:text-burnt transition-colors cursor-pointer group mb-10 focus:outline-none"
          id="gallery-back-trigger"
        >
          <ArrowLeft size={14} className="transform group-hover:-translate-x-1 transition-transform" />
          <span>Return to main page</span>
        </button>

        {/* Gallery Title Header */}
        <div id="gallery-header" className="max-w-3xl mb-12 border-b border-honey/30 pb-8">
          <span className="font-sans text-[10px] font-bold tracking-widest text-saffron bg-saffron/10 px-3 py-1 rounded-full uppercase">
            VISUAL PORTFOLIO
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-bold text-charcoal mt-4 tracking-tight leading-tight">
            The Aesthetic Archive
          </h1>
          <p className="font-sans text-charcoal/70 text-sm sm:text-base mt-4 font-light leading-relaxed">
            Take a self-guided high-definition tour of Shivalaya Villa. Filter between spacious common sections, intimate sleeping chambers, or our hallmark sunset pool pavilion to inspect layout alignment before you book.
          </p>
        </div>

        {/* Filter categories segment */}
        <div
          className="flex flex-wrap gap-2.5 mb-10 pb-4 border-b border-honey/20 scrollbar-thin overflow-x-auto scroll-smooth"
          id="gallery-filters"
        >
          {categoriesList.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveFilter(cat.value)}
              className={`px-5 py-2.5 text-xs font-sans uppercase font-bold tracking-wider rounded-lg transition-all duration-300 cursor-pointer focus:outline-none border ${
                activeFilter === cat.value
                  ? "bg-saffron text-white border-saffron shadow-lg shadow-saffron/10"
                  : "bg-white border-honey/30 text-charcoal/80 hover:bg-softbg hover:text-saffron"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Active count notice */}
        <div className="flex items-center gap-2 mb-6 font-sans text-xs text-charcoal/60">
          <ImageIcon size={12} className="text-saffron" />
          <span>Showing {filteredPhotos.length} high-resolution visual listings</span>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" id="gallery-image-grid">
          {filteredPhotos.map((photo, index) => (
            <div
              key={photo.id}
              onClick={() => setLightboxIndex(index)}
              className="relative aspect-[4/3] rounded-2xl overflow-hidden group cursor-pointer border border-honey/30 hover:border-saffron/60 hover:translate-y-[-4px] hover:shadow-lg transition-all duration-300"
              id={`gallery-thumb-${photo.id}`}
            >
              <img
                src={photo.url}
                alt={photo.title}
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              
              {/* Image hover treatment details overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6">
                <span className="self-end bg-saffron text-white text-[9px] font-sans font-bold uppercase tracking-wider py-1 px-2 rounded">
                  {photo.category.replace("-", " & ")}
                </span>
                
                <div className="flex items-end justify-between gap-4">
                  <div className="text-left">
                    <p className="font-sans text-honey text-[10px] font-bold uppercase tracking-wider">
                      CLICK TO ENLARGE
                    </p>
                    <h3 className="font-sans font-bold text-sm text-white leading-tight mt-1 line-clamp-1">
                      {photo.title}
                    </h3>
                  </div>
                  <div className="bg-white text-charcoal w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 shadow">
                    <Eye size={14} className="text-saffron" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal slider overlay */}
      {lightboxIndex !== null && filteredPhotos[lightboxIndex] && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex flex-col justify-between p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
          id="lightbox-overlay"
        >
          {/* Lightbox top utility bar */}
          <div className="flex justify-between items-center w-full z-10">
            <div className="text-left">
              <span className="text-[10px] uppercase font-bold text-saffron tracking-widest">
                Category: {filteredPhotos[lightboxIndex].category.replace("-", " & ")}
              </span>
              <h4 className="font-sans font-bold text-xs sm:text-sm text-cream/75 mt-1">
                {filteredPhotos[lightboxIndex].title}
              </h4>
            </div>

            <button
              onClick={() => setLightboxIndex(null)}
              className="bg-white/5 hover:bg-saffron p-3 rounded-full text-white cursor-pointer transition-colors focus:outline-none"
              aria-label="Close Lightbox"
            >
              <X size={20} />
            </button>
          </div>

          {/* Lightbox Mid: Slide Content with arrows */}
          <div className="relative flex-grow flex items-center justify-center max-w-5xl mx-auto w-full my-6">
            
            {/* Left Button */}
            <button
              onClick={handlePrev}
              className="absolute left-2 sm:left-4 z-10 bg-black/60 p-3 sm:p-4 rounded-full text-honey hover:text-white hover:bg-saffron transition-all cursor-pointer focus:outline-none border border-honey/25"
              aria-label="Previous Slide"
            >
              <ChevronLeft size={22} className="stroke-[2.5]" />
            </button>

            {/* Core Slide Frame */}
            <div className="relative aspect-[4/3] max-h-[70vh] w-full rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-black">
              <img
                src={filteredPhotos[lightboxIndex].url}
                alt={filteredPhotos[lightboxIndex].title}
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Right Button */}
            <button
              onClick={handleNext}
              className="absolute right-2 sm:right-4 z-10 bg-black/60 p-3 sm:p-4 rounded-full text-honey hover:text-white hover:bg-saffron transition-all cursor-pointer focus:outline-none border border-honey/25"
              aria-label="Next Slide"
            >
              <ChevronRight size={22} className="stroke-[2.5]" />
            </button>
          </div>

          {/* Lightbox Bottom indicator tracking */}
          <div className="w-full text-center z-10 text-cream/40 font-mono text-xs pb-4">
            Image {lightboxIndex + 1} of {filteredPhotos.length}
          </div>
        </div>
      )}
    </div>
  );
}
