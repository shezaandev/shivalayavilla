import React from "react";
import { Instagram, MapPin, Phone, MessageSquare, ArrowUp, Link as LinkIcon } from "lucide-react";
import { VILLA_METADATA } from "../data";

interface FooterProps {
  setCurrentView: (view: "home" | "gallery") => void;
}

export default function Footer({ setCurrentView }: FooterProps) {
  const handleScrollToSection = (id: string) => {
    setCurrentView("home");
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        const offset = 85;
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

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#FCFAFA] text-charcoal relative z-10 select-none border-t border-honey/40">
      
      {/* Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 items-start">
          
          {/* Col 1: Brand Wordmark (4 cols) */}
          <div className="md:col-span-4 flex flex-col items-start text-left">
            <span className="font-display font-bold text-2xl tracking-wide text-charcoal leading-none">
              SHIVALAYA VILLA
            </span>
            <span className="font-sans text-[10px] uppercase font-bold tracking-[0.3em] text-saffron mt-1 leading-none">
              Luxury Private Pool Retreat
            </span>
            <p className="font-sans text-xs text-charcoal/65 mt-5 leading-relaxed max-w-sm">
              Your private 5 BHK luxury sanctuary in the heart of Lonavala. Curated for unforgettable family milestones, birthday reunions, and corporate strategic escapes. Gated, staffed, and fully stocked.
            </p>
            
            {/* Social media handles */}
            <div className="flex items-center gap-3 mt-6">
              <a
                href={VILLA_METADATA.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white hover:bg-saffron text-saffron hover:text-white flex items-center justify-center transition-all duration-300 border border-honey/30"
                title="Follow us on Instagram"
                id="footer-insta-btn"
              >
                <Instagram size={16} />
              </a>
              <span className="font-sans text-xs text-charcoal/70">
                {VILLA_METADATA.instagram}
              </span>
            </div>
          </div>

          {/* Col 2: Quick Navigation Anchor Stack (4 cols) */}
          <div className="md:col-span-4 flex flex-col items-start text-left">
            <h4 className="font-sans text-[11px] font-bold uppercase text-saffron tracking-[0.2em] mb-6">
              QUICK NAVIGATION
            </h4>
            
            <div className="grid grid-cols-2 gap-x-6 gap-y-3 font-sans text-xs text-charcoal/70 w-full" id="footer-navigation-grid">
              <button
                onClick={() => handleScrollToSection("rooms-section")}
                className="hover:text-saffron transition-colors cursor-pointer text-left py-1"
              >
                Rooms & Spaces
              </button>
              <button
                onClick={() => handleScrollToSection("amenities-section")}
                className="hover:text-saffron transition-colors cursor-pointer text-left py-1"
              >
                Premium Amenities
              </button>
              <button
                onClick={() => {
                  setCurrentView("gallery");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="hover:text-saffron transition-colors cursor-pointer text-left py-1"
              >
                Full Gallery Page
              </button>
              <button
                onClick={() => handleScrollToSection("reviews-section")}
                className="hover:text-saffron transition-colors cursor-pointer text-left py-1"
              >
                Guest Reviews
              </button>
              <button
                onClick={() => handleScrollToSection("booking-section")}
                className="hover:text-saffron transition-colors cursor-pointer text-left py-1"
              >
                Book Direct Now
              </button>
              <a
                href={VILLA_METADATA.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-saffron transition-colors text-left py-1"
              >
                Google Maps Loc
              </a>
              <a
                href="https://www.makemytrip.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-saffron transition-colors flex items-center gap-1 text-left py-1"
              >
                <span>MakeMyTrip</span>
                <LinkIcon size={10} />
              </a>
              <a
                href="https://www.goibibo.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-saffron transition-colors flex items-center gap-1 text-left py-1"
              >
                <span>Goibibo</span>
                <LinkIcon size={10} />
              </a>
            </div>
          </div>

          {"md:col-span-4 flex flex-col items-start text-left w-full" === "md:col-span-4 flex flex-col items-start text-left w-full" && (
            /* Col 3: Contact details (4 cols) */
            <div className="md:col-span-4 flex flex-col items-start text-left w-full">
              <h4 className="font-sans text-[11px] font-bold uppercase text-saffron tracking-[0.2em] mb-6">
                CONTACT & BOOKINGS
              </h4>
              
              <ul className="space-y-4 font-sans text-xs text-charcoal/70" id="footer-contact-specs">
                <li className="flex items-start gap-2.5">
                  <MapPin size={14} className="text-saffron flex-shrink-0 mt-0.5" />
                  <span>{VILLA_METADATA.address}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone size={14} className="text-saffron flex-shrink-0" />
                  <a href={`tel:${VILLA_METADATA.contactPhone}`} className="hover:underline">
                    {VILLA_METADATA.contactPhoneFormatted}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MessageSquare size={14} fill="currentColor" className="text-saffron flex-shrink-0 mt-0.5" />
                  <div>
                    <a href={`https://wa.me/${VILLA_METADATA.whatsappPhone}`} target="_blank" rel="noopener noreferrer" className="hover:underline hover:text-saffron block font-semibold">
                      {VILLA_METADATA.whatsappPhoneFormatted}
                    </a>
                  </div>
                </li>
              </ul>

              {/* Price guarantee ribbon pill */}
              <div className="mt-8 bg-saffron text-white py-2 px-4 rounded-lg font-sans text-[11px] font-bold uppercase tracking-wider self-stretch text-center border-0 shadow-sm">
                Best Rate Guaranteed on Direct Bookings 🏡
              </div>
            </div>
          )}

        </div>

        {/* Bottom Bar copyright & references */}
        <div className="mt-16 pt-8 border-t border-honey/25 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans text-xs text-charcoal/45">
          <span>© 2026 Shivalaya Villa · Lonavala, Maharashtra. All rights reserved.</span>
          
          {/* Scroll to Top helper */}
          <button
            onClick={handleScrollTop}
            className="flex items-center gap-1 hover:text-saffron text-charcoal/45 cursor-pointer focus:outline-none"
            title="Scroll back to top"
            id="scroll-to-top"
          >
            <span>Back to top</span>
            <ArrowUp size={13} />
          </button>
        </div>

      </div>
    </footer>
  );
}
