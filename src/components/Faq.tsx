import React, { useState } from "react";
import { Plus, X, MessageSquare, ChevronDown, ChevronUp } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqData: FaqItem[] = [
    {
      question: "What is the price and what does it include?",
      answer: "Starting at ₹9,000 per night, the booking covers the entire villa — all 5 bedrooms, private pool, gazebo, living room, kitchen, and outdoor areas. The whole property is exclusively yours. No shared spaces, no strangers."
    },
    {
      question: "How do I confirm a booking?",
      answer: "WhatsApp us at +91 98191 89975 with your dates, guest count, and occasion. We confirm availability within 2 hours. A partial advance locks your dates. Direct bookings always get better rates than MakeMyTrip or Goibibo."
    },
    {
      question: "What is the check-in and check-out time?",
      answer: "Check-in is at 12 Noon and check-out is at 10 AM. Early check-in or late check-out can be arranged subject to availability — contact us at least 24 hours in advance. Additional charges may apply."
    },
    {
      question: "How many guests can stay?",
      answer: "The villa comfortably accommodates 12 to 16 guests across 5 bedrooms. The pool deck, gazebo, and living room are spacious enough for the full group to gather together."
    },
    {
      question: "Is the swimming pool private?",
      answer: "Yes, 100% private. The outdoor pool is 4.5 feet deep and exclusively for your group throughout your stay. Children must always be supervised by adults near the pool."
    },
    {
      question: "Is cooking allowed? What does the kitchen have?",
      answer: "Yes. The kitchen is fully equipped with a refrigerator, microwave, induction cooktop, and 20 litres of fresh mineral water replenished daily. Catering can also be arranged on request — mention it at the time of booking."
    },
    {
      question: "Are outside visitors allowed during the stay?",
      answer: "Only registered guests are permitted. Day visitors beyond the declared headcount require prior approval from management. This ensures the privacy and security of your group within the gated society."
    },
    {
      question: "What are the house rules on noise and celebrations?",
      answer: "Celebrations are warmly welcome — the gazebo and outdoor areas are made for it. Loud music should be kept at a considerate level after 10 PM out of respect for the Omega Retreat community."
    },
    {
      question: "What ID proof is required at check-in?",
      answer: "All guests must carry a valid government-issued photo ID. Aadhaar Card, Passport, Voter ID, or any other government ID is accepted. Verification is mandatory for all adult guests."
    },
    {
      question: "How far is the villa from Mumbai and Pune?",
      answer: "The villa is approximately 95 km from Mumbai (1.5–2 hours via the Expressway) and 65 km from Pune (1–1.5 hours). Lonavala Railway Station is about 5 km away. The management can arrange cab pickup from the station on request."
    }
  ];

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq-section" className="bg-cream py-24 px-4 sm:px-6 lg:px-8 text-charcoal">
      <div className="max-w-4xl mx-auto">
        {/* Header Block */}
        <div className="text-center mb-16" id="faq-header">
          <span className="font-sans text-[11px] uppercase text-saffron tracking-[0.25em] font-bold block mb-3">
            GOOD TO KNOW
          </span>
          <h2 className="font-display text-[32px] sm:text-4xl lg:text-[44px] text-charcoal font-bold leading-tight">
            Everything You Want to Ask, Answered.
          </h2>
        </div>

        {/* Accordion Stack */}
        <div className="space-y-4" id="faq-accordion-stack">
          {faqData.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`border border-[#1C1C1C]/10 rounded-xl transition-all duration-300 ${
                  isOpen
                    ? "bg-white border-l-[3px] border-l-saffron shadow-sm"
                    : "bg-white/40 hover:bg-white/70"
                }`}
                id={`faq-item-${idx}`}
              >
                {/* Header Toggle Row */}
                <button
                  type="button"
                  onClick={() => toggleAccordion(idx)}
                  className="w-full py-5 px-6 flex items-center justify-between text-left focus:outline-none cursor-pointer"
                >
                  <span className="font-sans font-bold text-sm sm:text-base text-charcoal pr-4">
                    {item.question}
                  </span>
                  <span className="text-saffron flex-shrink-0">
                    {isOpen ? <X size={20} /> : <Plus size={20} />}
                  </span>
                </button>

                {/* Smooth transition container */}
                <div
                  className="grid transition-all duration-300 ease-in-out"
                  style={{
                    gridTemplateRows: isOpen ? "1fr" : "0fr",
                    opacity: isOpen ? 1 : 0,
                  }}
                >
                  <div className="overflow-hidden">
                    <div className="px-6 pb-6 font-sans text-xs sm:text-sm text-charcoal/75 leading-relaxed">
                      {item.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Section Footer CTA */}
        <div className="mt-16 text-center border-t border-[#1C1C1C]/10 pt-12 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6" id="faq-footer">
          <span className="font-sans text-sm sm:text-base font-semibold text-charcoal/80">
            Still have a question?
          </span>
          <a
            href="https://wa.me/919819189975"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-saffron hover:bg-burnt text-white font-sans text-xs font-bold uppercase tracking-wider py-3.5 px-6 rounded-full transition-all duration-300 shadow hover:shadow-md cursor-pointer border-0"
            id="faq-wa-cta"
          >
            <MessageSquare size={14} fill="currentColor" />
            <span>Ask Us Directly →</span>
          </a>
        </div>
      </div>
    </section>
  );
}
