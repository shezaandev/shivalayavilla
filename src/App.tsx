import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Intro from "./components/Intro";
import Rooms from "./components/Rooms";
import Amenities from "./components/Amenities";
import Experience from "./components/Experience";
import Reviews from "./components/Reviews";
import BookingForm from "./components/BookingForm";
import NearbyAttractions from "./components/NearbyAttractions";
import Faq from "./components/Faq";
import Footer from "./components/Footer";
import GalleryPage from "./components/GalleryPage";
import { MessageSquare } from "lucide-react";
import { VILLA_METADATA } from "./data";

export default function App() {
  const [currentView, setCurrentView] = useState<"home" | "gallery">("home");
  const [showStickyBar, setShowStickyBar] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky bar on mobile when scrolled past hero
      if (window.scrollY > 500 && currentView === "home") {
        setShowStickyBar(true);
      } else {
        setShowStickyBar(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [currentView]);

  const handleExploreClick = () => {
    // Scrolls smoothly down to Intro / Editorial Section
    const introSection = document.getElementById("intro-section");
    if (introSection) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = introSection.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const handleBookClick = () => {
    const bookingSection = document.getElementById("booking-section");
    if (bookingSection) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = bookingSection.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const waMobileMessage = encodeURIComponent(
    "Hello Shivalaya Villa!\nI'm browsing your mobile site and would like to enquire about availability.\nPlease confirm pricing for ₹9,000/night starting package."
  );
  const mobileWhatsappUrl = `https://wa.me/${VILLA_METADATA.whatsappPhone}?text=${waMobileMessage}`;

  return (
    <div className="bg-white text-charcoal min-h-screen font-sans flex flex-col justify-between overflow-x-hidden relative select-none">
      {/* Sticky Header Navbar */}
      <Navbar currentView={currentView} setCurrentView={setCurrentView} />

      {/* Main Core View Area */}
      <main className="flex-grow">
        {currentView === "home" ? (
          <div className="animate-[fadeIn_0.5s_ease-out]">
            {/* Section 1: Cinematic Hero */}
            <Hero onExploreClick={handleExploreClick} onBookClick={handleBookClick} />

            {/* Section 2: Property Editorial Intro */}
            <Intro />

            {/* Section 3: Luxury Rooms Slider with Expanded Lightboxes */}
            <Rooms />

            {/* Section 4: Grid of 12 Amenities with Collapsible List for Mobile */}
            <Amenities />

            {/* Section 5: Bento visual layout & Occasion types */}
            <Experience onViewGalleryClick={() => {
              setCurrentView("gallery");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }} />

            {/* Section 6: OTA Star Reviews Carousel with Aggregate Score Card */}
            <Reviews />

            {/* Section 7: Nearby Attractions Guide */}
            <NearbyAttractions />

            {/* Section 8: Frequently Asked Questions Accordion */}
            <Faq />

            {/* Section 9: Enquiries dynamic form calculator & responsive maps details */}
            <BookingForm />
          </div>
        ) : (
          <div className="animate-[fadeIn_0.5s_ease-out]">
            {/* Immersive Categorizable Visual Archive Subpage */}
            <GalleryPage onBackClick={() => {
              setCurrentView("home");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }} />
          </div>
        )}
      </main>

      {/* Section 8: Brand-driven footer */}
      <Footer setCurrentView={setCurrentView} />

      {/* Mobile Sticky CTA Bar - Appears upon scrolling past Hero view on small dimensions */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-40 bg-saffron text-white h-16 shadow-2xl border-t border-honey/40 transition-all duration-300 md:hidden flex items-center justify-between px-6 ${
          showStickyBar ? "translate-y-0 opacity-100" : "translate-y-full opacity-0 pointer-events-none"
        }`}
        id="mobile-sticky-cta"
      >
        <div className="text-left">
          <span className="text-[10px] uppercase font-bold tracking-widest text-[#FFF]/70 block leading-none">
            STARTING FROM
          </span>
          <span className="font-display text-lg font-bold text-white mt-1 block leading-none">
            ₹9,000 <span className="font-sans text-xs font-normal">/ night</span>
          </span>
        </div>

        <a
          href={mobileWhatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white text-saffron font-sans text-xs font-bold uppercase tracking-wider py-2.5 px-5 rounded-lg flex items-center gap-1.5 shadow"
          id="mobile-sticky-wa-trigger"
        >
          <MessageSquare size={13} fill="currentColor" />
          <span>Book Now</span>
        </a>
      </div>

    </div>
  );
}
