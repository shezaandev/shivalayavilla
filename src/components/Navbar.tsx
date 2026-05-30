import React, { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { VILLA_METADATA } from "../data";

interface NavbarProps {
  currentView: "home" | "gallery";
  setCurrentView: (view: "home" | "gallery") => void;
}

export default function Navbar({ currentView, setCurrentView }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    setIsOpen(false);
    setCurrentView("home");
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        const offset = 80; // height of fixed navbar
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = element.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    }, 100);
  };

  const handleGalleryClick = () => {
    setIsOpen(false);
    setCurrentView("gallery");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <nav
        id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-[#1C1C1C]/10 shadow-sm py-3 text-[#1C1C1C]"
          : "bg-white/85 backdrop-blur-sm border-b border-white/0 py-5 text-[#1C1C1C]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          
          {/* Left: Brand Wordmark */}
          <button
            onClick={() => {
              setCurrentView("home");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex flex-col items-start cursor-pointer text-left focus:outline-none"
            id="nav-logo"
          >
            <span className="font-display font-bold text-2xl tracking-wide text-charcoal leading-none">
              SHIVALAYA
            </span>
            <span className="font-sans text-[10px] uppercase font-bold tracking-[0.35em] text-honey mt-1 leading-none">
              VILLA · LONAVALA
            </span>
          </button>

          {/* Center: Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8" id="desktop-links">
            <button
              onClick={() => handleNavClick("rooms-section")}
              className={`font-sans text-xs tracking-wider uppercase font-medium transition-colors duration-200 cursor-pointer relative group py-1 ${
                currentView === "home" ? "text-charcoal" : "text-charcoal/70"
              }`}
            >
              <span>Rooms</span>
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-saffron transition-all duration-300 group-hover:w-full"></span>
            </button>
            <button
              onClick={() => handleNavClick("amenities-section")}
              className="font-sans text-xs tracking-wider uppercase font-medium text-charcoal/80 hover:text-saffron transition-colors duration-200 cursor-pointer relative group py-1"
            >
              <span>Amenities</span>
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-saffron transition-all duration-300 group-hover:w-full"></span>
            </button>
            <button
              onClick={handleGalleryClick}
              className={`font-sans text-xs tracking-wider uppercase font-medium transition-colors duration-200 cursor-pointer relative group py-1 ${
                currentView === "gallery" ? "text-saffron font-bold border-b border-saffron" : "text-charcoal/80 hover:text-saffron"
              }`}
            >
              <span>Gallery</span>
              {currentView !== "gallery" && (
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-saffron transition-all duration-300 group-hover:w-full"></span>
              )}
            </button>
            <button
              onClick={() => handleNavClick("reviews-section")}
              className="font-sans text-xs tracking-wider uppercase font-medium text-charcoal/80 hover:text-saffron transition-colors duration-200 cursor-pointer relative group py-1"
            >
              <span>Reviews</span>
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-saffron transition-all duration-300 group-hover:w-full"></span>
            </button>
            <button
              onClick={() => handleNavClick("faq-section")}
              className="font-sans text-xs tracking-wider uppercase font-medium text-charcoal/80 hover:text-saffron transition-colors duration-200 cursor-pointer relative group py-1"
            >
              <span>FAQ</span>
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-saffron transition-all duration-300 group-hover:w-full"></span>
            </button>
            <button
              onClick={() => handleNavClick("nearby-section")}
              className="font-sans text-xs tracking-wider uppercase font-medium text-charcoal/80 hover:text-saffron transition-colors duration-200 cursor-pointer relative group py-1"
            >
              <span>Explore</span>
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-saffron transition-all duration-300 group-hover:w-full"></span>
            </button>
            <button
              onClick={() => handleNavClick("location-section")}
              className="font-sans text-xs tracking-wider uppercase font-medium text-charcoal/80 hover:text-saffron transition-colors duration-200 cursor-pointer relative group py-1"
            >
              <span>Location</span>
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-saffron transition-all duration-300 group-hover:w-full"></span>
            </button>
          </div>

          {/* Right: CTA Booking Button */}
          <div className="hidden md:flex items-center space-x-4" id="nav-cta-wrapper">
            <a
              href={`tel:${VILLA_METADATA.contactPhone}`}
              className="text-charcoal/90 hover:text-saffron flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-wider transition-all"
              id="nav-phone-link"
            >
              <Phone size={13} className="text-saffron" />
              <span>{VILLA_METADATA.contactPhoneFormatted}</span>
            </a>
            <button
              onClick={() => handleNavClick("booking-section")}
              className="px-5 py-2.5 bg-saffron text-white text-xs font-bold uppercase tracking-wider rounded-full hover:bg-burnt transition-all duration-350 cursor-pointer shadow-md shadow-saffron/20 animate-pulse-glow"
              id="nav-book-btn"
            >
              Book Now
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-3">
            <a
              href={`tel:${VILLA_METADATA.contactPhone}`}
              className="p-2 text-honey hover:text-saffron transition-colors"
              title="Call Us"
            >
              <Phone size={18} />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-honey hover:text-saffron focus:outline-none p-1 transition-colors"
              aria-label="Toggle Menu"
              id="mobile-menu-trigger"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
    </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 md:hidden bg-[#FCFAFA] z-[100] transition-all duration-300 overflow-y-auto flex flex-col ${
          isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-full pointer-events-none"
        }`}
        id="mobile-nav-panel"
      >
        {/* Mobile Header Inside Overlay to ensure zero overlapping */}
        <div className="flex items-center justify-between h-14 px-4 sm:px-6 py-8 border-b border-honey/20">
          <div className="flex flex-col items-start text-left">
            <span className="font-display font-bold text-2xl tracking-wide text-charcoal leading-none">
              SHIVALAYA
            </span>
            <span className="font-sans text-[10px] uppercase font-bold tracking-[0.35em] text-honey mt-1 leading-none">
              VILLA · LONAVALA
            </span>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="text-honey hover:text-saffron focus:outline-none p-1 transition-colors"
            aria-label="Close Menu"
          >
            <X size={24} />
          </button>
        </div>

        {/* Mobile Links Content Grid */}
        <div className="flex-1 flex flex-col items-center justify-center space-y-6 py-12 px-6 text-center">
          <button
            onClick={() => handleNavClick("rooms-section")}
            className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-charcoal/90 hover:text-saffron transition-colors py-2 w-full"
          >
            Rooms
          </button>
          <button
            onClick={() => handleNavClick("amenities-section")}
            className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-charcoal/90 hover:text-saffron transition-colors py-2 w-full"
          >
            Amenities
          </button>
          <button
            onClick={handleGalleryClick}
            className={`font-sans text-sm tracking-[0.2em] uppercase py-2 w-full transition-colors ${
              currentView === "gallery" ? "text-saffron font-bold" : "text-charcoal/90 hover:text-saffron"
            }`}
          >
            Gallery
          </button>
          <button
            onClick={() => handleNavClick("reviews-section")}
            className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-charcoal/90 hover:text-saffron transition-colors py-2 w-full"
          >
            Reviews
          </button>
          <button
            onClick={() => handleNavClick("faq-section")}
            className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-charcoal/90 hover:text-saffron transition-colors py-2 w-full"
          >
            FAQ
          </button>
          <button
            onClick={() => handleNavClick("nearby-section")}
            className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-charcoal/90 hover:text-saffron transition-colors py-2 w-full"
          >
            Explore
          </button>
          <button
            onClick={() => handleNavClick("location-section")}
            className="font-sans text-sm tracking-[0.2em] uppercase font-bold text-charcoal/90 hover:text-saffron transition-colors py-2 w-full"
          >
            Location
          </button>

          {/* Quick CTAs inside mobile menu */}
          <div className="pt-8 w-full max-w-xs flex flex-col space-y-4 border-t border-honey/20">
            <a
              href={`tel:${VILLA_METADATA.contactPhone}`}
              className="text-saffron hover:text-burnt font-sans text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 py-1"
            >
              <Phone size={14} className="text-saffron" />
              <span>Call: {VILLA_METADATA.contactPhoneFormatted}</span>
            </a>
            <button
              onClick={() => handleNavClick("booking-section")}
              className="py-4 bg-saffron text-white text-xs font-bold uppercase tracking-[0.25em] rounded-full hover:bg-burnt transition-all w-full shadow-md shadow-saffron/15"
            >
              Book Whole Villa
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
