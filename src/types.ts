export interface Room {
  id: string;
  name: string;
  badge: string;
  features: string[];
  image: string;
  description: string;
}

export interface Amenity {
  id: string;
  iconName: string; // Dynamic Lucide icon key
  label: string;
  subLabel: string;
}

export interface Review {
  id: string;
  name: string;
  quote: string;
  rating: number;
  source: "MakeMyTrip" | "Goibibo" | "Direct Stay";
  date: string;
}

export interface GalleryPhoto {
  id: string;
  url: string;
  category: "exterior" | "bedrooms" | "dining-living" | "pool-gazebo" | "details";
  title: string;
}

export interface OccasionCard {
  id: string;
  title: string;
  description: string;
  iconName: string; // Dynamic Lucide icon key
}

export interface BookingEnquiry {
  checkIn: string;
  checkOut: string;
  guestsCount: number;
  occasion: string;
  name: string;
  phone: string;
}
