import React from "react";
import { Clock, MessageSquare } from "lucide-react";

interface Attraction {
  id: number;
  name: string;
  distance: string;
  category: string;
  description: string;
  timeNeeded: string;
  bestSeason: string;
}

export default function NearbyAttractions() {
  const attractions: Attraction[] = [
    {
      id: 1,
      name: "Bhushi Dam",
      distance: "~8 km · 15 min",
      category: "Nature & Waterfalls",
      description: "The most iconic Lonavala experience — monsoon water cascading over rocky steps in the middle of the hills. Go early on weekends.",
      timeNeeded: "2–3 hours",
      bestSeason: "July – September (Monsoon)"
    },
    {
      id: 2,
      name: "Lion's Point",
      distance: "~14 km · 22 min",
      category: "Viewpoint",
      description: "Panoramic 180° views of Sahyadri valleys, layers of misty hills, and a dozen seasonal waterfalls. Sunrise and sunset are unmissable.",
      timeNeeded: "1–2 hours",
      bestSeason: "Monsoon & Winter"
    },
    {
      id: 3,
      name: "Karla & Bhaja Caves",
      distance: "~11 km · 20 min",
      category: "History & Heritage",
      description: "Ancient Buddhist rock-cut shrines dating back to the 3rd century BC — among the finest cave architecture in all of India. Entry ₹40.",
      timeNeeded: "2–2.5 hours",
      bestSeason: "Year Round"
    },
    {
      id: 4,
      name: "Tiger's Leap",
      distance: "~12 km · 20 min",
      category: "Nature & Viewpoint",
      description: "A dramatic cliff jutting over the valley, shaped like a leaping tiger. One of the most photographed spots in the Western Ghats. Free entry.",
      timeNeeded: "1 hour",
      bestSeason: "Monsoon"
    },
    {
      id: 5,
      name: "Lohagad Fort",
      distance: "~16 km · 30 min",
      category: "Trek & Heritage",
      description: "A magnificent Maratha-era hill fort surrounded by lush green trails — perfect for beginners. Sweeping views of Visapur Fort across the valley.",
      timeNeeded: "3–4 hours",
      bestSeason: "Monsoon & Winter"
    },
    {
      id: 6,
      name: "Imagicaa Theme Park",
      distance: "~27 km · 30 min",
      category: "Adventure & Family",
      description: "India's premier theme park — 130 acres with a Theme Park, Water Park, and Snow Park. The ideal full-day outing for families and groups.",
      timeNeeded: "Full day",
      bestSeason: "Year Round"
    }
  ];

  const quickDistances = [
    { from: "Bhushi Dam", dist: "8 km · 15 min", to: "Lonavala Market", tDist: "5 km · 10 min" },
    { from: "Karla & Bhaja Caves", dist: "11 km · 20 min", to: "Tiger's Leap", tDist: "12 km · 20 min" },
    { from: "Lion's Point", dist: "14 km · 22 min", to: "Lohagad Fort", tDist: "16 km · 30 min" },
    { from: "Imagicaa Theme Park", dist: "27 km · 30 min", to: "Lonavala Railway Station", tDist: "5 km · 10 min" },
    { from: "Pune", dist: "65 km · ~1 hr", to: "Mumbai", tDist: "95 km · ~1.5 hr" }
  ];

  return (
    <section id="nearby-section" className="bg-[#FCFAFA] text-charcoal py-24 px-4 sm:px-6 lg:px-8 relative select-none">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Block */}
        <div className="text-left mb-16 max-w-3xl" id="nearby-header">
          <span className="font-sans text-[11px] uppercase text-saffron tracking-[0.25em] font-bold block mb-3">
            EXPLORE THE REGION
          </span>
          <h2 className="font-display text-[32px] sm:text-5xl font-bold text-charcoal tracking-tight leading-tight mb-4">
            Step Outside. The Sahyadris Are Waiting.
          </h2>
          <p className="font-cormorant italic text-lg sm:text-2xl text-charcoal/80 max-w-2xl leading-relaxed">
            Everything from ancient caves to waterfalls, all within 30 minutes of your villa.
          </p>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8" id="attractions-grid">
          {attractions.map((att) => (
            <div
              key={att.id}
              className="bg-white border-[1.5px] border-honey rounded-2xl p-7 flex flex-col justify-between hover:border-saffron hover:-translate-y-1 transition-all duration-200 ease-out shadow-sm text-left group"
              id={`attraction-card-${att.id}`}
            >
              <div>
                {/* Top Row: Name + Distance */}
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-xl sm:text-[20px] font-bold text-charcoal leading-tight">
                    {att.name}
                  </h3>
                  <span className="bg-saffron text-white font-sans text-[11px] font-bold px-3 py-1 rounded-full whitespace-nowrap">
                    {att.distance}
                  </span>
                </div>

                {/* Category tag */}
                <span className="font-sans text-[11px] text-burnt uppercase font-bold tracking-wider mt-1.5 block">
                  {att.category}
                </span>

                {/* Description */}
                <p className="font-sans text-xs sm:text-[15px] text-charcoal/75 leading-[1.7] line-clamp-2 mt-4 font-normal">
                  {att.description}
                </p>
              </div>

              <div>
                {/* Thin Honey Divider */}
                <hr className="border-honey/40 my-4" />

                {/* Bottom Row */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-honey font-sans text-xs sm:text-[13px] font-medium">
                    <Clock size={14} className="text-honey flex-shrink-0" />
                    <span>{att.timeNeeded}</span>
                  </div>
                  <span className="font-sans text-[11px] text-charcoal/50 font-medium">
                    {att.bestSeason}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Full-width strip footer */}
        <div className="mt-16 bg-white rounded-3xl p-8 sm:p-10 border border-honey/30 shadow-sm" id="nearby-strip">
          <span className="font-sans text-[11px] uppercase text-saffron tracking-[0.25em] font-bold block mb-6 text-center sm:text-left">
            FROM YOUR VILLA'S DOOR
          </span>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4 text-left font-sans text-xs sm:text-[13px] text-charcoal/70">
            {quickDistances.map((distPair, idx) => (
              <div
                key={idx}
                className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-honey/15 py-3 gap-2"
              >
                <div className="flex items-center justify-between sm:justify-start gap-2 w-full sm:w-[48%]">
                  <span className="font-bold text-charcoal">{distPair.from}</span>
                  <span className="text-saffron font-mono text-xs">{distPair.dist}</span>
                </div>
                <span className="hidden sm:inline text-honey/35">|</span>
                <div className="flex items-center justify-between sm:justify-start gap-2 w-full sm:w-[48%]">
                  <span className="font-bold text-charcoal">{distPair.to}</span>
                  <span className="text-saffron font-mono text-xs">{distPair.tDist}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Centered Cab assistance CTA */}
          <div className="mt-12 text-center" id="cab-services-cta">
            <h4 className="font-display text-xl sm:text-2xl font-bold text-charcoal mb-6">
              Need a cab to explore?
            </h4>
            <a
              href="https://wa.me/919819189975"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-saffron hover:bg-burnt text-white font-sans text-xs font-bold uppercase tracking-widest py-3.5 px-8 rounded-full transition-all duration-300 shadow hover:shadow-md cursor-pointer border-0"
              id="nearby-wa-button"
            >
              <MessageSquare size={14} fill="currentColor" />
              <span>We'll Arrange It →</span>
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}
