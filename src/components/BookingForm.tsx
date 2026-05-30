import React, { useState, useEffect } from "react";
import { Phone, MessageSquare, MapPin, Calendar, Clock, Star, Users, ExternalLink } from "lucide-react";
import { VILLA_METADATA } from "../data";

export default function BookingForm() {
  // Set default dates to show immediate calculation
  // Let's set check-in to next Friday, check-out to Sunday
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guestsCount, setGuestsCount] = useState(12);
  const [occasion, setOccasion] = useState("Family Stay");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [nights, setNights] = useState(2);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    // Set default dates on load
    const today = new Date();
    const nextFriday = new Date(today);
    nextFriday.setDate(today.getDate() + ((5 + 7 - today.getDay()) % 7 || 7)); // Next Friday
    
    const nextSunday = new Date(nextFriday);
    nextSunday.setDate(nextFriday.getDate() + 2); // Next Sunday

    const formatDateForInput = (d: Date) => {
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, "0");
      const day = String(d.getDate()).padStart(2, "0");
      return `${year}-${month}-${day}`;
    };

    setCheckIn(formatDateForInput(nextFriday));
    setCheckOut(formatDateForInput(nextSunday));
  }, []);

  useEffect(() => {
    if (!checkIn || !checkOut) {
      setNights(0);
      return;
    }
    const cin = new Date(checkIn).getTime();
    const cout = new Date(checkOut).getTime();
    if (isNaN(cin) || isNaN(cout)) {
      setNights(0);
      return;
    }
    const diff = cout - cin;
    const calcNights = Math.ceil(diff / (1000 * 60 * 60 * 24));
    setNights(calcNights > 0 ? calcNights : 0);
  }, [checkIn, checkOut]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Structure message
    const formattedIn = checkIn ? new Date(checkIn).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "Not specified";
    const formattedOut = checkOut ? new Date(checkOut).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "Not specified";

    const text = `Hello Shivalaya Villa!
I'd like to enquire about booking availability.
- Name: ${name || "Guest"}
- Phone: ${phone || "Not specified"}
- Check-in: ${formattedIn}
- Check-out: ${formattedOut}
- Nights: ${nights || "Flexible"}
- Guests: ${guestsCount} Guests
- Occasion: ${occasion}

Please confirm availability and pricing. Thank you!`;

    const encodedText = encodeURIComponent(text);
    const waUrl = `https://wa.me/${VILLA_METADATA.whatsappPhone}?text=${encodedText}`;
    
    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      window.open(waUrl, "_blank");
    }, 1500);
  };

  const calculatedTotal = nights * VILLA_METADATA.basePrice;

  return (
    <section
      id="booking-section"
      className="bg-white py-24 px-4 sm:px-6 lg:px-8 text-charcoal relative border-b border-honey/15"
    >
      <div className="max-w-7xl mx-auto">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left: Dynamic Booking Form Card (7 cols) */}
          <div className="lg:col-span-7">
            <div
              className="bg-softbg border border-honey/30 rounded-3xl p-6 sm:p-10 text-charcoal shadow relative overflow-hidden text-left"
              id="booking-card"
            >
              {/* Highlight strip on top card */}
              <div className="absolute top-0 left-0 right-0 h-2 bg-saffron"></div>

              {/* Card Meta Header */}
              <div className="mb-8" id="booking-card-header">
                <span className="font-sans text-[10px] font-bold tracking-widest text-saffron bg-saffron/10 px-3 py-1 rounded-full uppercase leading-none">
                  ⚡ DIRECT BOOKING BENEFITS
                </span>
                <h3 className="font-display text-3xl font-bold text-charcoal tracking-tight mt-3">
                  Reserve Your Dates
                </h3>
                <p className="font-sans text-charcoal/70 text-xs sm:text-sm mt-1">
                  Enquire directly for the guaranteed lowest pricing — bypass high OTA commissions.
                </p>
              </div>

              {/* Main Booking Form */}
              <form onSubmit={handleSubmit} className="space-y-6" id="villa-booking-form">
                
                {/* Dates Dual Input block */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col">
                    <label className="font-sans text-xs font-bold text-charcoal/80 mb-2 flex items-center gap-1.5">
                      <Calendar size={13} className="text-saffron" />
                      <span>Check-In Date</span>
                    </label>
                    <input
                      type="date"
                      required
                      value={checkIn}
                      min={new Date().toISOString().split("T")[0]}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="bg-white text-charcoal border border-honey/30 rounded-xl px-4 py-3 font-sans text-sm focus:border-saffron focus:ring-1 focus:ring-saffron [color-scheme:light]"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="font-sans text-xs font-bold text-charcoal/80 mb-2 flex items-center gap-1.5">
                      <Calendar size={13} className="text-saffron" />
                      <span>Check-Out Date</span>
                    </label>
                    <input
                      type="date"
                      required
                      value={checkOut}
                      min={checkIn || new Date().toISOString().split("T")[0]}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="bg-white text-charcoal border border-honey/30 rounded-xl px-4 py-3 font-sans text-sm focus:border-saffron focus:ring-1 focus:ring-saffron [color-scheme:light]"
                    />
                  </div>
                </div>

                {/* Dropdown selectors Block */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col">
                    <label className="font-sans text-xs font-bold text-charcoal/80 mb-2 flex items-center gap-1.5">
                      <Users size={13} className="text-saffron" />
                      <span>No. of Guests</span>
                    </label>
                    <select
                      value={guestsCount}
                      onChange={(e) => setGuestsCount(parseInt(e.target.value))}
                      className="bg-white text-charcoal border border-honey/30 rounded-xl px-4 py-3 font-sans text-sm cursor-pointer"
                    >
                      {Array.from({ length: 16 }).map((_, i) => (
                        <option key={i + 1} value={i + 1} className="bg-white text-charcoal">
                          {i + 1} Guest{i > 0 && "s"} {i === 11 && "(Starting)"} {i === 15 && "(Maximum Capacity)"}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col">
                    <label className="font-sans text-xs font-bold text-charcoal/80 mb-2 flex items-center gap-1.5 font-sans">
                      <Star size={13} className="text-saffron" />
                      <span>Occasion Type</span>
                    </label>
                    <select
                      value={occasion}
                      onChange={(e) => setOccasion(e.target.value)}
                      className="bg-white text-charcoal border border-honey/30 rounded-xl px-4 py-3 font-sans text-sm cursor-pointer"
                    >
                      <option value="Family Getaway" className="bg-white text-charcoal">Family Getaway</option>
                      <option value="Birthday Bash" className="bg-white text-charcoal">Birthday Bash 🎂</option>
                      <option value="Corporate Retreat" className="bg-white text-charcoal">Corporate Retreat 🏢</option>
                      <option value="Anniversary celebration" className="bg-white text-charcoal">Anniversary celebration 💍</option>
                      <option value="Friends reunion" className="bg-white text-charcoal">Friends reunion</option>
                      <option value="Other Celebratory Escape" className="bg-white text-charcoal">Other Celebratory Escape</option>
                    </select>
                  </div>
                </div>

                {/* Contact Names Input Block */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col">
                    <label className="font-sans text-xs font-bold text-charcoal/80 mb-2">
                      Your Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="bg-white text-charcoal placeholder-charcoal/40 border border-honey/30 rounded-xl px-4 py-3 font-sans text-sm focus:border-saffron focus:ring-1"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="font-sans text-xs font-bold text-charcoal/80 mb-2">
                      Phone / WhatsApp Number
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +91 98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="bg-white text-charcoal placeholder-charcoal/40 border border-honey/30 rounded-xl px-4 py-3 font-sans text-sm focus:border-saffron focus:ring-1"
                    />
                  </div>
                </div>

                {/* Dynamic Calculated pricing panel */}
                <div className="bg-white rounded-2xl p-5 border border-honey/30 flex flex-col sm:flex-row items-center justify-between gap-4 mt-6 shadow-sm">
                  <div className="text-left w-full sm:w-auto">
                    <span className="font-sans text-[10px] font-bold text-charcoal/50 uppercase block tracking-wider">
                      DYNAMIC ESTIMATED RATE
                    </span>
                    <div className="flex items-baseline gap-1 mt-1">
                      <span className="font-display text-3xl font-bold text-saffron">
                        ₹{VILLA_METADATA.basePrice.toLocaleString("en-IN")}
                      </span>
                      <span className="font-sans text-xs text-charcoal/60">
                        / night (Starting)
                      </span>
                    </div>
                  </div>

                  {nights > 0 ? (
                    <div className="text-right sm:text-right w-full sm:w-auto border-t sm:border-t-0 border-honey/20 pt-3 sm:pt-0">
                      <span className="font-sans text-[10px] font-bold text-charcoal/50 uppercase block tracking-wider">
                        ESTIMATED TOTAL FOR {nights} NIGHT{nights > 1 && "S"}
                      </span>
                      <span className="font-sans text-xl sm:text-2xl font-bold text-charcoal block mt-1">
                        ₹{calculatedTotal.toLocaleString("en-IN")}
                      </span>
                    </div>
                  ) : (
                    <span className="font-sans text-xs text-saffron/90 font-medium italic text-right w-full sm:w-auto">
                      Please enter a valid check-out date
                    </span>
                  )}
                </div>

                {/* CTA Buttons */}
                <div className="space-y-3 pt-4">
                  <button
                    type="submit"
                    className="w-full h-14 bg-saffron hover:bg-burnt text-white font-sans text-[15px] font-bold uppercase tracking-wider rounded-xl transition-all duration-350 shadow-md flex items-center justify-center gap-2 cursor-pointer animate-pulse-glow border-0"
                    id="submit-enquiry-wa"
                  >
                    <MessageSquare size={18} fill="currentColor" />
                    <span>{success ? "Opening WhatsApp..." : "📲 Send Enquiry on WhatsApp"}</span>
                  </button>

                  <a
                    href={`tel:${VILLA_METADATA.contactPhone}`}
                    className="w-full h-12 border border-honey/30 hover:border-saffron text-charcoal hover:bg-softbg font-sans text-xs font-bold uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-2"
                    id="submit-enquiry-phone"
                  >
                    <Phone size={14} className="text-saffron" />
                    <span>📞 Call +91 98191 89975</span>
                  </a>
                </div>

              </form>
            </div>
          </div>

          {/* Right: Address details and clean Google Maps embed (5 cols) */}
          <div id="location-section" className="lg:col-span-5 flex flex-col justify-between h-full space-y-8 text-left">
            
            {/* Context Heading */}
            <div>
              <span className="font-sans text-xs tracking-[0.25em] font-medium text-saffron uppercase mb-3 block">
                LOCATION DETAILS
              </span>
              <h2 className="font-display text-4xl font-bold text-charcoal tracking-tight">
                Quiet & Gated, Close to Everything.
              </h2>
              <p className="font-sans text-charcoal/70 text-sm mt-4 leading-relaxed font-light">
                Located securely at B-31, Omega Retreat in Nangargaon. Shivalaya guarantees peaceful, private mountain backdrops while being barely a 10-minute drive from the main Lonavala railway junctions.
              </p>
            </div>

            {/* Google map iframe with custom frame wrapper */}
            <div className="bg-softbg p-2 border border-honey/35 rounded-2xl overflow-hidden relative group">
              <iframe
                title="Shivalaya Villa Location on Google Maps"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3780.2070387550186!2d73.41829877598818!3d18.75659838272591!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bbf83f6f1c4dfeb%3A0xc6822c918a38520!2sOmega%20Retreat%20Nangargaon!5e0!3m2!1sen!2sin!4v1716942000000!5m2!1sen!2sin"
                className="w-full h-64 border-0 rounded-xl"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
              
              {/* Maps Open Direct Handle link */}
              <div className="p-3 flex items-center justify-between font-sans text-xs bg-white">
                <span className="text-charcoal/85 line-clamp-1">{VILLA_METADATA.address}</span>
                <a
                  href={VILLA_METADATA.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-saffron hover:text-burnt flex items-center gap-1 font-bold flex-shrink-0"
                >
                  <span>Open Maps</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>

            {/* Contact Stack details */}
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="bg-saffron/10 p-2 rounded-lg text-saffron mt-0.5">
                  <Phone size={16} />
                </div>
                <div className="text-left font-sans text-sm">
                  <p className="font-bold text-saffron text-xs uppercase tracking-wider">DIRECT CONTACT</p>
                  <p className="text-charcoal font-medium mt-1">Primary: <a href={`tel:${VILLA_METADATA.contactPhone}`} className="hover:underline text-saffron font-bold">{VILLA_METADATA.contactPhoneFormatted}</a></p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-saffron/10 p-2 rounded-lg text-saffron mt-0.5">
                  <MessageSquare size={16} fill="currentColor" />
                </div>
                <div className="text-left font-sans text-sm">
                  <p className="font-bold text-saffron text-xs uppercase tracking-wider">WHATSAPP ENQUIRIES</p>
                  <p className="text-charcoal font-medium mt-1">
                    Chat with us: <a href={`https://wa.me/${VILLA_METADATA.whatsappPhone}`} target="_blank" rel="noopener noreferrer" className="hover:underline text-saffron font-bold">{VILLA_METADATA.whatsappPhoneFormatted}</a>
                  </p>
                </div>
              </div>

              {/* Info chips for standard clock times check-in & out */}
              <div className="flex flex-wrap gap-3 pt-4">
                <div className="bg-softbg border border-honey/30 rounded-lg py-2.5 px-4 flex items-center gap-2">
                  <Clock size={14} className="text-saffron" />
                  <span className="font-sans text-xs tracking-wide text-charcoal/90 font-medium">
                    Check-in: <strong className="text-charcoal font-bold">12:00 NOON</strong>
                  </span>
                </div>

                <div className="bg-softbg border border-honey/30 rounded-lg py-2.5 px-4 flex items-center gap-2">
                  <Clock size={14} className="text-saffron" />
                  <span className="font-sans text-xs tracking-wide text-charcoal/90 font-medium">
                    Check-out: <strong className="text-charcoal font-bold">10:00 AM</strong>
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
