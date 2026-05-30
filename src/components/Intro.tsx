import React, { useEffect, useState, useRef } from "react";
import { ArrowRight } from "lucide-react";

interface CounterProps {
  end: number;
  decimals?: number;
  suffix?: string;
  duration?: number;
}

function AnimatedCounter({ end, decimals = 0, suffix = "", duration = 1200 }: CounterProps) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLSpanElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const currentVal = progress * end;
      setCount(currentVal);

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCount(end);
      }
    };

    window.requestAnimationFrame(step);
  }, [hasStarted, end, duration]);

  return (
    <span ref={elementRef}>
      {count.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export default function Intro() {
  const handleScrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="intro-section"
      className="bg-white py-20 px-4 sm:px-6 lg:px-8 text-charcoal relative z-10 border-b border-honey/15"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Editorial: 60% Width */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <span className="font-sans text-xs tracking-[0.25em] font-bold text-saffron uppercase mb-3">
              THE VILLA INTRO
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold leading-tight mb-8 text-charcoal">
              Your Private Slice of <br />
              the Sahyadris.
            </h2>
            <div className="font-sans text-base sm:text-lg text-charcoal/80 leading-relaxed space-y-6">
              <p>
                Tucked inside the elite, gated community of <strong className="text-saffron font-semibold">Omega Retreat in Nangargaon</strong>, 
                Shivalaya is not just a holiday rental — it’s the dedicated canvas for your 
                most cherished memories. Family reunions, milestone birthdays, corporate escapes, and legendary celebrations — 
                this five-bedroom estate has hosted and perfected them all.
              </p>
              <p>
                Wake up to clean, misty Lonavala winds washing over the balconies. Spend long afternoons 
                drifting aimlessly in your private pool. As shadows lengthen, gather under the illuminated gazebo 
                bar with your favorite people and let the laughter echo.
              </p>
            </div>
            
            <button
              onClick={() => handleScrollToSection("amenities-section")}
              className="mt-8 font-sans text-sm font-bold text-saffron hover:text-burnt underline cursor-pointer flex items-center gap-2 group transition-colors focus:outline-none"
              id="intro-amenities-link"
            >
              <span>See All Amenities</span>
              <ArrowRight size={16} className="transform group-hover:translate-x-1.5 transition-transform" />
            </button>
          </div>

          {/* Right Stats: 40% Width (2x2 Grid) */}
          <div className="lg:col-span-5 w-full">
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              {/* Stat card 1 */}
              <div className="bg-softbg border border-honey/30 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow hover:border-honey/60 transition-all duration-300 animate-gentle-float">
                <div className="font-display text-4xl sm:text-5xl font-bold text-saffron mb-2">
                  <AnimatedCounter end={5} />
                </div>
                <div>
                  <span className="font-sans font-semibold text-charcoal bg-transparent block text-sm sm:text-base leading-snug">
                    BHK Bedrooms
                  </span>
                  <span className="font-sans text-xs text-charcoal/60 mt-1 block">
                    All En-suite baths
                  </span>
                </div>
              </div>

              {/* Stat card 2 */}
              <div className="bg-softbg border border-honey/30 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow hover:border-honey/60 transition-all duration-300">
                <div className="font-display text-4xl sm:text-5xl font-bold text-saffron mb-2">
                  <AnimatedCounter end={16} suffix="+" />
                </div>
                <div>
                  <span className="font-sans font-semibold text-charcoal bg-transparent block text-sm sm:text-base leading-snug">
                    Guest Capacity
                  </span>
                  <span className="font-sans text-xs text-charcoal/60 mt-1 block">
                    Comfortably fits 12-16
                  </span>
                </div>
              </div>

              {/* Stat card 3 */}
              <div className="bg-softbg border border-honey/30 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow hover:border-honey/60 transition-all duration-300">
                <div className="font-display text-4xl sm:text-5xl font-bold text-saffron mb-2">
                  <AnimatedCounter end={4.5} decimals={1} suffix=" ft" />
                </div>
                <div>
                  <span className="font-sans font-semibold text-charcoal bg-transparent block text-sm sm:text-base leading-snug">
                    Pool Depth
                  </span>
                  <span className="font-sans text-xs text-charcoal/60 mt-1 block">
                    Filtered & exclusive
                  </span>
                </div>
              </div>

              {/* Stat card 4 */}
              <div className="bg-softbg border border-honey/30 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow hover:border-honey/60 transition-all duration-300">
                <div className="font-display text-4xl sm:text-5xl font-bold text-saffron mb-2">
                  <AnimatedCounter end={4.3} decimals={1} suffix="★" />
                </div>
                <div>
                  <span className="font-sans font-semibold text-charcoal bg-transparent block text-sm sm:text-base leading-snug">
                    Rating Score
                  </span>
                  <span className="font-sans text-xs text-charcoal/60 mt-1 block">
                    MMT & Goibibo reviews
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
