import { HallInfo, MenuItem, PackagePlan, GalleryItem, Testimonial } from '../types';

import marqueeExteriorImg from '../assets/images/usman_marquee_hero_1785233348654.jpg';
import marqueeInteriorImg from '../assets/images/marquee_interior_1785231144554.jpg';
import cateringBuffetImg from '../assets/images/catering_buffet_1785231161579.jpg';

export const VENUE_DETAILS = {
  name: "Usman Grand Marque",
  tagline: "Faisalabad's Premier Luxury Event Marquee & Banquet Hall",
  address: "Millat Road, Millat Town, Khayaban E Kareem, Faisalabad, Punjab, Pakistan",
  plusCode: "F4M4+JG Faisalabad, Pakistan",
  phone: "+92 325 7910222",
  phoneFormatted: "+92 325 7910222",
  whatsappNumber: "923257910222",
  openingHours: "Open Daily · Closes 10:00 PM (Per Provincial Event Timings)",
  capacity: "Up to 1,200 Guests",
  parking: "Valet Parking for 300+ Vehicles",
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Usman+Grand+Marque+Millat+Road+Faisalabad",
  instagramUrl: "https://www.instagram.com/usmangrandmarquee/",
  tiktokUrl: "https://www.tiktok.com/@usmangrandmarqueefsd",
  facebookUrl: "https://www.facebook.com/search/top?q=Usman%20Grand%20Marquee%20Millat%20Road%20Faisalabad"
};

export const HALLS_DATA: HallInfo[] = [
  {
    id: "hall-a",
    name: "Grand Royal Marquee (Hall A)",
    title: "Opulent Pillarless Grand Ballroom for Majestic Wedding Celebrations",
    capacity: "400 - 1,200 Guests",
    minGuests: 400,
    maxGuests: 1200,
    area: "18,000 Sq. Ft.",
    description: "Featuring 28-foot soaring ceilings adorned with imported crystal chandeliers, fully carpeted flooring, heavy-duty central HVAC cooling & heating, and an expansive 60-foot royal stage setup.",
    features: [
      "28ft High Ceiling with Crystal Chandeliers",
      "Pillarless Spacious Floor Plan",
      "Heavy Duty Central HVAC Climate Control",
      "Dedicated Private Bridal Suite with Attached Lounge",
      "Integrated Concert Quality JBL Sound System",
      "Heavy Duty Silent Diesel Generator Backup (Zero Blackouts)"
    ],
    image: marqueeExteriorImg,
    accentColor: "from-amber-500 to-yellow-600"
  },
  {
    id: "hall-b",
    name: "Executive Crystal Hall (Hall B)",
    title: "Elegantly Designed Venue for Intimate Weddings, Mehndis & Corporate Galas",
    capacity: "150 - 500 Guests",
    minGuests: 150,
    maxGuests: 500,
    area: "9,000 Sq. Ft.",
    description: "Designed for intimate Baraat, Valima, Mehndi, and high-profile corporate annual functions. Comes equipped with customizable LED wall backdrops, soft ambient lighting, and chiavari seating.",
    features: [
      "Customizable 4K Ultra-HD LED Stage Screen",
      "Mood-Controlled RGB Lighting Sequences",
      "Gold & Silver Chiavari Seating Arrangements",
      "Executive Buffet Setup Layout",
      "Dedicated Entrance & VIP Parking Zone",
      "Full Climate Control & Uninterrupted Power"
    ],
    image: marqueeInteriorImg,
    accentColor: "from-emerald-500 to-teal-700"
  }
];

export const PACKAGES_DATA: PackagePlan[] = [
  {
    id: "silver-classic",
    name: "Silver Classic",
    tagline: "Essential elegance for memorable family gatherings",
    pricePerHeadPkr: 2200,
    color: "border-slate-300 bg-slate-50/80 text-slate-900",
    items: [
      "Chicken Pulao / Chicken Biryani",
      "Chicken Qorma / Karahi",
      "Mixed Vegetable or Chana Curry",
      "Fresh Tandoori Naan & Roti",
      "Shahi Kheer / Firni",
      "Mint Raita & Fresh Salad Bar",
      "Cold Drinks & Mineral Water"
    ],
    includedServices: [
      "Standard Hall Carpet Layout",
      "Round Table Seating & Linens",
      "Basic Stage & Lighting Setup",
      "Complimentary Crockery & Cutlery",
      "Service Waiters & Supervisors"
    ]
  },
  {
    id: "gold-imperial",
    name: "Gold Imperial",
    tagline: "Our most popular choice for grand Baraat & Valima events",
    pricePerHeadPkr: 3200,
    featured: true,
    color: "border-amber-400 bg-gradient-to-b from-amber-50/90 to-yellow-50/90 text-amber-950",
    items: [
      "Special Mutton Biryani / Chicken Dumpukht",
      "Desi Ghee Mutton Karahi",
      "Live Barbecue Chicken Seekh Kabab",
      "Peshawari Roghani Naan & Garlic Roti",
      "Warm Gulab Jamun with Ice Cream",
      "Cold Bar: Soft Drinks & Mineral Water",
      "Special Kashmiri Chai / Green Tea Station"
    ],
    includedServices: [
      "Premium Floral Stage Backdrop & Sofa",
      "Gold Chiavari Chairs with Satin Bows",
      "Crystal Chandelier Ambiance Illumination",
      "Red Carpet Entrance Corridor",
      "Private VIP Bridal Suite Access",
      "Valet Parking Assistance"
    ]
  },
  {
    id: "platinum-royal",
    name: "Platinum Royal",
    tagline: "The ultimate 5-star royal banquet experience with live cooking stations",
    pricePerHeadPkr: 4500,
    color: "border-emerald-600 bg-gradient-to-b from-emerald-50/90 to-teal-50/90 text-emerald-950",
    items: [
      "Royal Special Mutton Dum Biryani",
      "Lahori Mutton Champ Karahi",
      "Live Barbecue: Mutton Kabab + Chicken Boti",
      "Crispy Fish Finger Starter with Tartar Dip",
      "Assorted Roghani, Kalonji & Till Naan",
      "Shahi Tukda & Warm Gulab Jamun",
      "Exotic Fruit Salad & Ice Cream Counter",
      "Kashmiri Chai & Green Tea Bar"
    ],
    includedServices: [
      "Custom Grand Stage & Floral Entrance Archway",
      "Cold Fire Entry Sparks & Flower Shower Cannon",
      "4K Ultra-HD LED Stage Screen Display",
      "Dedicated Event Coordinator & Supervisor Team",
      "Bridal Suite with Refreshment Tray",
      "Complete Valet Parking & Backup Generator Power"
    ]
  }
];

export const MENU_ITEMS_CATALOG: MenuItem[] = [
  // Starters
  { id: 's1', category: 'Starter', name: 'Chicken Tempura Finger with Dip', description: 'Crispy fried chicken fillets served with garlic mayo', priceDeltaPkr: 250, isPopular: true },
  { id: 's2', category: 'Starter', name: 'Chicken Corn Soup', description: 'Classic warm thick soup served with crackers', priceDeltaPkr: 180 },
  { id: 's3', category: 'Starter', name: 'Mini Fish Boti', description: 'Marinated fried Rahu fish bites with mint dip', priceDeltaPkr: 350 },

  // Main Course
  { id: 'm1', category: 'Main Course', name: 'Special Mutton Dum Biryani', description: 'Aromatic basmati rice cooked with tender mutton chunks and spices', priceDeltaPkr: 600, isPopular: true },
  { id: 'm2', category: 'Main Course', name: 'Chicken Degi Biryani', description: 'Authentic Lahori style spiced chicken biryani', priceDeltaPkr: 350 },
  { id: 'm3', category: 'Main Course', name: 'Desi Ghee Mutton Karahi', description: 'Fresh mutton cooked in pure desi ghee with ginger and green chilies', priceDeltaPkr: 750, isPopular: true },
  { id: 'm4', category: 'Main Course', name: 'Chicken White Qorma', description: 'Creamy cashew and almond gravy with tender chicken', priceDeltaPkr: 380 },
  { id: 'm5', category: 'Main Course', name: 'Palak Paneer / Dal Makhani', description: 'Rich vegetarian dish options for special guests', priceDeltaPkr: 200 },

  // BBQ Station
  { id: 'b1', category: 'BBQ Station', name: 'Chicken Seekh Kabab (Live)', description: 'Juicy spiced minced chicken kababs grilled live', priceDeltaPkr: 300, isPopular: true },
  { id: 'b2', category: 'BBQ Station', name: 'Mutton Seekh Kabab (Live)', description: 'Mouthwatering mutton kababs charcoal grilled', priceDeltaPkr: 500 },
  { id: 'b3', category: 'BBQ Station', name: 'Malai Boti', description: 'Tender creamy chicken tikka boti', priceDeltaPkr: 350 },

  // Breads
  { id: 'br1', category: 'Breads', name: 'Roghani Naan', description: 'Sesame seed brushed soft naan', priceDeltaPkr: 50 },
  { id: 'br2', category: 'Breads', name: 'Garlic Butter Naan', description: 'Infused with roasted garlic and butter', priceDeltaPkr: 70 },
  { id: 'br3', category: 'Breads', name: 'Kalonji Tandoori Roti', description: 'Freshly baked whole wheat tandoori roti with black seeds', priceDeltaPkr: 30 },

  // Dessert
  { id: 'd1', category: 'Dessert', name: 'Hot Gulab Jamun with Ice Cream', description: 'Fresh warm gulab jamuns paired with vanilla ice cream', priceDeltaPkr: 250, isPopular: true },
  { id: 'd2', category: 'Dessert', name: 'Shahi Kheer in Clay Pots', description: 'Traditional slow-cooked rice pudding topped with pistachios', priceDeltaPkr: 200 },
  { id: 'd3', category: 'Dessert', name: 'Gajar Ka Halwa (Seasonal)', description: 'Warm carrot halwa rich in khoya and dry fruits', priceDeltaPkr: 280 },

  // Beverages
  { id: 'bev1', category: 'Beverages', name: 'Soft Drinks & Chilled Mineral Water', description: 'Unlimited Coca Cola / Pepsi / Sprite & Water', priceDeltaPkr: 150 },
  { id: 'bev2', category: 'Beverages', name: 'Special Pink Kashmiri Chai', description: 'Aromatic tea served with crushed pistachios and almonds', priceDeltaPkr: 180, isPopular: true }
];

export const GALLERY_IMAGES: GalleryItem[] = [
  {
    id: "g1",
    title: "Royal Grand Hall Floral Stage",
    category: "Stage Decor",
    image: marqueeInteriorImg,
    caption: "Magnificent red and white orchid stage decoration at Usman Grand Marque."
  },
  {
    id: "g2",
    title: "Grand Illumination & Facade",
    category: "Baraat",
    image: marqueeExteriorImg,
    caption: "Shining night exterior corridor welcoming Baraat guests."
  },
  {
    id: "g3",
    title: "Live Gourmet Buffet Spread",
    category: "Buffet",
    image: cateringBuffetImg,
    caption: "5-star catering presentation featuring Mutton Karahi and live BBQ stations."
  },
  {
    id: "g4",
    title: "Emerald Mehndi Theme Setup",
    category: "Mehndi",
    image: marqueeInteriorImg,
    caption: "Vibrant yellow and emerald drapes with traditional floral swings."
  },
  {
    id: "g5",
    title: "Crystal Chandelier Ambiance",
    category: "Valima",
    image: marqueeExteriorImg,
    caption: "Elegant white gold Valima setup with chiavari seating."
  }
];

export const FAQS = [
  {
    question: "What is the maximum guest capacity at Usman Grand Marque?",
    answer: "Usman Grand Marque features two main venues: Hall A (Grand Royal Marquee) accommodates up to 1,200 guests comfortably, while Hall B (Executive Crystal Hall) accommodates 150 to 500 guests."
  },
  {
    question: "Where is Usman Grand Marque located in Faisalabad?",
    answer: "We are prime-located on Millat Road, Millat Town Khayaban E Kareem, Faisalabad, Pakistan (Plus Code: F4M4+JG Faisalabad). Easily accessible from all parts of Faisalabad with spacious parking."
  },
  {
    question: "What are your operating timings?",
    answer: "Our booking office and marquee are open daily. Events strictly close at 10:00 PM per Punjab Government event time regulations."
  },
  {
    question: "Do you provide electricity backup during events?",
    answer: "Yes! We operate heavy-duty silent industrial diesel generators with automatic transfer switches ensuring 100% continuous uninterrupted power for stage lights, HVAC, and sound systems."
  },
  {
    question: "How can I book or check date availability?",
    answer: "You can use our online Booking Inquiry form on this website, call us directly at +92 325 7910222, or send an instant WhatsApp message to +92 325 7910222 to lock your date."
  }
];

export const REVIEWS_DATA: Testimonial[] = [
  {
    id: "rev-1",
    author: "Asif Rehan",
    role: "Local Guide",
    badge: "Local Guide",
    stats: "16 reviews · 901 photos",
    rating: 5,
    timeAgo: "Edited 7 months ago",
    text: "Good place for marriage ceremony",
    avatarColor: "bg-amber-600"
  },
  {
    id: "rev-2",
    author: "Arbab Chaudhary",
    role: "Verified Guest",
    stats: "2 reviews",
    rating: 5,
    timeAgo: "7 months ago",
    text: "Nice sitting plan and food",
    avatarColor: "bg-emerald-600"
  },
  {
    id: "rev-3",
    author: "Ameer Zada",
    role: "Verified Guest",
    stats: "1 review",
    rating: 5,
    timeAgo: "Edited 4 weeks ago",
    text: "very beautiful view and good managment and services",
    avatarColor: "bg-blue-600"
  }
];
