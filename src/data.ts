import { Room, Amenity, Review, GalleryPhoto, OccasionCard } from "./types";

export const VILLA_METADATA = {
  name: "Shivalaya Villa",
  contactPhone: "+919819189975",
  contactPhoneFormatted: "+91 98191 89975",
  whatsappPhone: "+919819189975",
  whatsappPhoneFormatted: "+91 98191 89975",
  instagram: "@shivalaya_villa",
  instagramUrl: "https://www.instagram.com/shivalaya_villa",
  mapsUrl: "https://maps.app.goo.gl/ojbo2eKDZnDZkaTz5",
  address: "B-31, Omega Retreat, Nangargaon, Lonavala, Maharashtra 410401",
  basePrice: 9000,
};

export const ROOMS_DATA: Room[] = [
  {
    id: "suite-ground",
    name: "Ground Floor Suite",
    badge: "Ground Floor · En-suite Bath",
    features: [
      "Plush King-size bed with orthopedic mattress",
      "Premium zero-gravity full-body massage chair",
      "Direct walk-out access to the swimming pool",
      "En-suite private bathroom with running hot water",
      "Equipped with fresh sheets, premium duvet & luxury toiletries",
    ],
    image: "/images/room-suite-ground.jpg",
    description: "Perfect for family elders or pool lovers, this expansive ground floor suite offers fluid indoor-outdoor luxury combined with recovery tools like our premium robotic massage chair.",
  },
  {
    id: "master-first",
    name: "Master Bedroom",
    badge: "First Floor · Balcony",
    features: [
      "Royal King-size bed & classic upholstery",
      "Spacious en-suite private bathroom & modern fittings",
      "Intimate two-seater private conversation sofa",
      "Expansive private balcony with sweeping Lonavala mountain views",
      "Full vanity mirror with automated backlit lighting",
    ],
    image: "/images/room-master-first.jpg",
    description: "The crown jewel of the first floor. This master bedroom features warm ambient woodwork, ultra-soft linens, and an attached spacious balcony that captures Lonavala's signature morning mist.",
  },
  {
    id: "skyview-upper",
    name: "Skyview Bedroom",
    badge: "Upper Floor · Dual Balcony",
    features: [
      "Attached luxury bathroom with ventilation",
      "Dual private balconies providing a 270-degree view",
      "Spectacular view of Lonavala's majestic morning mist",
      "Dedicated wooden writing desk/dressing table",
      "Double wardrobe storage for extended vacation wardrobes",
    ],
    image: "/images/room-skyview-upper.jpg",
    description: "Perched high for total privacy, the Skyview room is an architectural retreat featuring twin private balconies, flooding the room with pleasant daylight and breathtaking mist-capped mountain angles.",
  },
  {
    id: "gazebo-room",
    name: "Gazebo Bedroom",
    badge: "Cosy Room · Garden Facing",
    features: [
      "Scenic gazebo-facing window capturing garden blooms",
      "Incredibly warm and intimate lighting setup",
      "Preloaded fresh, hypoallergenic premium linens",
      "Close proximity to the open-air common areas",
      "Quiet personal atmosphere ideal for unwinding",
    ],
    image: "/images/room-gazebo-room.jpg",
    description: "Designed for deep rest, this room provides an intimate boutique hotel feel with immediate garden vistas, letting you observe midnight pool reflections and lush greenery right from your bed.",
  },
  {
    id: "gazebo-deck",
    name: "The Gazebo & Pool Deck",
    badge: "Outdoor · All-Day Hub",
    features: [
      "Custom pool-adjacent wooden pavilion with soft ambient bulbs",
      "Heavy duty JBL Bar Studio Bluetooth soundbar support",
      "Dedicated multi-tier mini-bar counter setup",
      "Premium reclining patio sunloungers with safety umbrellas",
      "Immaculately filtered 4.5 ft private swimming pool with step-access",
    ],
    image: "/images/room-gazebo-deck.jpg",
    description: "The primary social heartbeat of the estate. Sunbathe on clean lounge chairs, cast your favorite party playlists over premium audio, mix summer drinks at the bar, and jump straight into the pristine pool.",
  }
];

export const AMENITIES_DATA: Amenity[] = [
  {
    id: "pool",
    iconName: "Waves",
    label: "Private Pool",
    subLabel: "4.5 ft deep · Pure filtered",
  },
  {
    id: "rooms",
    iconName: "Bed",
    label: "5 Bedrooms",
    subLabel: "Attached baths · Fresh linen",
  },
  {
    id: "kitchen",
    iconName: "ChefHat",
    label: "Equipped Kitchen",
    subLabel: "Fridge · Microwave · Induction",
  },
  {
    id: "massage",
    iconName: "Sparkles",
    label: "Massage Chair",
    subLabel: "Robotic, ground floor suite",
  },
  {
    id: "jbl",
    iconName: "Music",
    label: "JBL Sound System",
    subLabel: "Fills the pool/gazebo deck",
  },
  {
    id: "gazebo",
    iconName: "Palmtree",
    label: "Terrace & Gazebo",
    subLabel: "Cozy open-air seating area",
  },
  {
    id: "tv",
    iconName: "Tv",
    label: "Smart Satellite TV",
    subLabel: "Fitted in living zone · Wi-Fi",
  },
  {
    id: "gated",
    iconName: "ShieldCheck",
    label: "Gated Society",
    subLabel: "Secure · Omega Retreat entry",
  },
  {
    id: "parking",
    iconName: "Car",
    label: "On-site Parking",
    subLabel: "Secure spaces for 3 vehicles",
  },
  {
    id: "hotwater",
    iconName: "Flame",
    label: "Hot Water Supply",
    subLabel: "Geysers in all en-suite baths",
  },
  {
    id: "mineralwater",
    iconName: "Droplet",
    label: "20L Mineral Water",
    subLabel: "Replenished daily for drinking",
  },
  {
    id: "housekeeping",
    iconName: "Brush",
    label: "Daily Housekeeping",
    subLabel: "Regular daily cleaning & waste",
  }
];

export const GALLERY_DATA: GalleryPhoto[] = [
  {
    id: "gal-1",
    url: "/images/gallery-exterior-twilight.jpg",
    category: "exterior",
    title: "Shivalaya Villa Twilight Exterior & Pool",
  },
  {
    id: "gal-2",
    url: "/images/gallery-pool-deck-lit.jpg",
    category: "pool-gazebo",
    title: "Pristine Swimming Pool & Elegant Gazebo Lit Up",
  },
  {
    id: "gal-3",
    url: "/images/gallery-bedroom-master.jpg",
    category: "bedrooms",
    title: "Luxury King Bed Master Suite with Sunlit Balcony",
  },
  {
    id: "gal-4",
    url: "/images/gallery-living-dining.jpg",
    category: "dining-living",
    title: "Fully Integrated Living Area & Spacious Dining",
  },
  {
    id: "gal-5",
    url: "/images/gallery-bedroom-ground.jpg",
    category: "bedrooms",
    title: "Ground Floor Restful Suite with Pool Entry",
  },
  {
    id: "gal-6",
    url: "/images/gallery-bedroom-skyview.jpg",
    category: "bedrooms",
    title: "Upper Skyview Cozy Double Guest Room Setup",
  },
  {
    id: "gal-7",
    url: "/images/gallery-exterior-day.jpg",
    category: "exterior",
    title: "Architectural Symmetry & Gated Estate Greenery",
  },
  {
    id: "gal-8",
    url: "/images/gallery-pool-morning.jpg",
    category: "pool-gazebo",
    title: "Morning Sunrays Over Refreshed Swim Waters",
  },
  {
    id: "gal-9",
    url: "/images/gallery-detail-bedside.jpg",
    category: "details",
    title: "Artistic Bedside Lighting & Cozy Timber Furnishings",
  },
  {
    id: "gal-10",
    url: "/images/gallery-detail-linens.jpg",
    category: "details",
    title: "Fresh, Sanitized Linens & Towels Awaiting Guests",
  },
  {
    id: "gal-11",
    url: "/images/gallery-living-sofa.jpg",
    category: "dining-living",
    title: "Sunlit Lounge & Conversation Sofa Seating",
  },
  {
    id: "gal-12",
    url: "/images/gallery-pool-sunset.jpg",
    category: "pool-gazebo",
    title: "Social Gatherings, Music, and Lakeside Sunset vibes",
  }
];

export const OCCASIONS_DATA: OccasionCard[] = [
  {
    id: "birthday",
    title: "🎂 Birthday Bashes",
    description: "Host dynamic poolside birthday memories, with custom JBL vibes, beautiful outdoor cake cutters, and no stranger interruptions.",
    iconName: "Gift",
  },
  {
    id: "corporate",
    title: "🏢 Corporate Retreats",
    description: "Align your team objectives in quiet privacy. Gather around the table and pool for fresh discussions away from office noise.",
    iconName: "Briefcase",
  },
  {
    id: "anniversary",
    title: "💍 Anniversary Escapes",
    description: "Commemorate milestone achievements with custom dining, elegant decorations, and luxurious garden sunset backdrops.",
    iconName: "Heart",
  }
];

export const REVIEWS_DATA: Review[] = [
  {
    id: "rev-1",
    name: "Rohit M.",
    quote: "The cleanliness of the rooms and pool is impressive. The massage chair, spacious rooms, and outdoor area make it truly special.",
    rating: 5,
    source: "MakeMyTrip",
    date: "May 2026",
  },
  {
    id: "rev-2",
    name: "Priya S.",
    quote: "Location is peaceful and secure — inside a gated society. Staff is prompt, helpful, and friendly. Absolute value for money.",
    rating: 5,
    source: "Goibibo",
    date: "April 2026",
  },
  {
    id: "rev-3",
    name: "Amit K.",
    quote: "Perfect for a family outing. The pool, the gazebo, the JBL speakers at night — magical experience for everyone.",
    rating: 4,
    source: "MakeMyTrip",
    date: "March 2026",
  },
  {
    id: "rev-4",
    name: "Sneha D.",
    quote: "The villa is well-maintained and has great amenities. Would definitely book again for our next group trip.",
    rating: 5,
    source: "Goibibo",
    date: "February 2026",
  }
];
