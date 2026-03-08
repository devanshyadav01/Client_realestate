import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";
import property4 from "@/assets/property-4.jpg";

export interface Property {
  id: string;
  title: string;
  price: number;
  location: string;
  city: string;
  type: "Villa" | "Apartment" | "Penthouse" | "Townhouse" | "Beach House";
  listingType: "Buy" | "Rent";
  beds: number;
  baths: number;
  area: number;
  yearBuilt: number;
  description: string;
  shortDescription: string;
  image: string;
  images: string[];
  amenities: string[];
  agent: {
    name: string;
    phone: string;
    email: string;
  };
  featured: boolean;
}

export const properties: Property[] = [
  {
    id: "1",
    title: "Skyline Penthouse with Panoramic Views",
    price: 4500000,
    location: "Manhattan, Upper East Side",
    city: "New York",
    type: "Penthouse",
    listingType: "Buy",
    beds: 4,
    baths: 3,
    area: 3200,
    yearBuilt: 2022,
    description: "Experience unparalleled luxury in this stunning penthouse offering breathtaking 360-degree views of the Manhattan skyline. Featuring floor-to-ceiling windows, marble finishes, a gourmet kitchen with top-of-the-line appliances, and a private terrace perfect for entertaining.",
    shortDescription: "Stunning penthouse with panoramic city views and premium finishes.",
    image: property1,
    images: [property1, property2, property3],
    amenities: ["Parking", "Gym", "Security", "Balcony", "Smart Home", "Concierge"],
    agent: { name: "Sarah Mitchell", phone: "+1 (212) 555-0147", email: "sarah@luxestate.com" },
    featured: true,
  },
  {
    id: "2",
    title: "Oceanfront Villa with Infinity Pool",
    price: 8200000,
    location: "Palm Jumeirah",
    city: "Dubai",
    type: "Villa",
    listingType: "Buy",
    beds: 6,
    baths: 5,
    area: 7500,
    yearBuilt: 2023,
    description: "A masterpiece of modern architecture on the iconic Palm Jumeirah. This villa features an infinity pool overlooking the Arabian Gulf, private beach access, Italian marble throughout, and a home cinema. The epitome of Dubai luxury living.",
    shortDescription: "Beachfront villa with infinity pool on Palm Jumeirah.",
    image: property2,
    images: [property2, property1, property4],
    amenities: ["Pool", "Parking", "Garden", "Security", "Smart Home", "Beach Access"],
    agent: { name: "Ahmed Al-Rashid", phone: "+971 4 555 0198", email: "ahmed@luxestate.com" },
    featured: true,
  },
  {
    id: "3",
    title: "Georgian Townhouse in Mayfair",
    price: 12500000,
    location: "Mayfair, Westminster",
    city: "London",
    type: "Townhouse",
    listingType: "Buy",
    beds: 5,
    baths: 4,
    area: 4800,
    yearBuilt: 1820,
    description: "A meticulously restored Georgian townhouse in the heart of Mayfair, blending period features with contemporary luxury. Original fireplaces, sweeping staircases, and modern amenities throughout, including a wine cellar and landscaped garden.",
    shortDescription: "Restored Georgian townhouse in prestigious Mayfair.",
    image: property3,
    images: [property3, property1, property2],
    amenities: ["Garden", "Parking", "Security", "Wine Cellar", "Fireplace"],
    agent: { name: "James Worthington", phone: "+44 20 7555 0312", email: "james@luxestate.com" },
    featured: true,
  },
  {
    id: "4",
    title: "Sky Suite at Marina Bay",
    price: 15000,
    location: "Marina Bay",
    city: "Singapore",
    type: "Apartment",
    listingType: "Rent",
    beds: 3,
    baths: 2,
    area: 2100,
    yearBuilt: 2021,
    description: "Ultra-modern sky suite with floor-to-ceiling windows showcasing the stunning Marina Bay skyline. Features include a private elevator, smart home technology, and access to world-class amenities including rooftop infinity pool and sky lounge.",
    shortDescription: "Ultra-modern sky suite overlooking Marina Bay.",
    image: property4,
    images: [property4, property1, property3],
    amenities: ["Pool", "Gym", "Security", "Balcony", "Smart Home", "Concierge"],
    agent: { name: "Li Wei Chen", phone: "+65 6555 0421", email: "liwei@luxestate.com" },
    featured: true,
  },
  {
    id: "5",
    title: "Modern Loft in SoHo",
    price: 2800000,
    location: "SoHo, Manhattan",
    city: "New York",
    type: "Apartment",
    listingType: "Buy",
    beds: 2,
    baths: 2,
    area: 1800,
    yearBuilt: 2020,
    description: "A sleek industrial-chic loft in the heart of SoHo featuring exposed brick, 14-foot ceilings, and designer finishes throughout. Walk to world-class dining, galleries, and shopping.",
    shortDescription: "Industrial-chic loft with designer finishes in SoHo.",
    image: property1,
    images: [property1, property4, property2],
    amenities: ["Gym", "Security", "Smart Home"],
    agent: { name: "Sarah Mitchell", phone: "+1 (212) 555-0147", email: "sarah@luxestate.com" },
    featured: false,
  },
  {
    id: "6",
    title: "Tropical Beach House",
    price: 5500000,
    location: "Sentosa Cove",
    city: "Singapore",
    type: "Beach House",
    listingType: "Buy",
    beds: 4,
    baths: 3,
    area: 4200,
    yearBuilt: 2019,
    description: "A stunning waterfront residence in the exclusive Sentosa Cove community, with private berth, resort-style pool, and lush tropical gardens.",
    shortDescription: "Waterfront residence with private berth in Sentosa Cove.",
    image: property2,
    images: [property2, property3, property4],
    amenities: ["Pool", "Garden", "Parking", "Security", "Beach Access"],
    agent: { name: "Li Wei Chen", phone: "+65 6555 0421", email: "liwei@luxestate.com" },
    featured: false,
  },
];

export const cities = [
  { name: "New York", count: 234, image: "city-newyork" },
  { name: "Dubai", count: 189, image: "city-dubai" },
  { name: "London", count: 312, image: "city-london" },
  { name: "Singapore", count: 156, image: "city-singapore" },
];

export const categories = [
  { name: "Luxury Villas", icon: "🏡", count: 124 },
  { name: "Apartments", icon: "🏢", count: 456 },
  { name: "Commercial", icon: "🏬", count: 89 },
  { name: "Beach Houses", icon: "🏖️", count: 67 },
  { name: "Farm Houses", icon: "🌾", count: 34 },
  { name: "Penthouses", icon: "🌆", count: 78 },
];

export function formatPrice(price: number, listingType: "Buy" | "Rent"): string {
  if (price >= 1000000) {
    return `$${(price / 1000000).toFixed(1)}M`;
  }
  if (price >= 1000) {
    return `$${(price / 1000).toFixed(0)}K${listingType === "Rent" ? "/mo" : ""}`;
  }
  return `$${price}${listingType === "Rent" ? "/mo" : ""}`;
}
