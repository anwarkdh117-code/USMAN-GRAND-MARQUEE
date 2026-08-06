import { HallInfo, MenuItem, PackagePlan, GalleryItem, Testimonial } from '../types';

import marqueeExteriorImg from '../assets/images/usman_marquee_hero_1785233348654.jpg';
import marqueeInteriorImg from '../assets/images/marquee_interior_1785231144554.jpg';
import aestheticHallImg from '../assets/images/aesthetic_hall_interior_1786010910001.jpg';
import cateringBuffetImg from '../assets/images/catering_buffet_1785231161579.jpg';

export const VENUE_DETAILS = {
  name: "Usman Grand Marquee",
  tagline: "Faisalabad's Premier Luxury Event Marquee & Banquet Hall",
  address: "Millat Road, Millat Town, Khayaban E Kareem, Faisalabad, Punjab, Pakistan",
  plusCode: "F4M4+JG Faisalabad, Pakistan",
  phone: "+92 325 7910222",
  phoneFormatted: "+92 325 7910222",
  whatsappNumber: "923257910222",
  openingHours: "Open Daily · Closes 10:00 PM (Per Provincial Event Timings)",
  capacity: "Up to 1,200 Guests",
  parking: "Valet Parking for 300+ Vehicles",
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Usman+Grand+Marquee+Millat+Road+Faisalabad",
  instagramUrl: "https://www.instagram.com/usmangrandmarquee/",
  tiktokUrl: "https://www.tiktok.com/@usmangrandmarqueefsd",
  facebookUrl: "https://www.facebook.com/search/top?q=Usman%20Grand%20Marquee%20Millat%20Road%20Faisalabad"
};

export const HALLS_DATA: HallInfo[] = [
  {
    id: "hall-a",
    name: "Usman Grand Marquee (Hall A)",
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
    name: "Aesthetic Hall (Hall B)",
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
    image: aestheticHallImg,
    accentColor: "from-emerald-500 to-teal-700"
  }
];

export const OFFICIAL_TERMS = [
  "Confirmed guest count will be charged. Any extra guests attending will be charged on a per-head basis.",
  "50% Advance payment required at the time of booking, and remaining 50% balance must be settled before the function starts.",
  "In case of event cancellation, advance payment will NOT be refunded under any circumstances.",
  "Children aged 5 to 10 years will be charged at Half Rate; children above 10 years are charged at Full Rate.",
  "Official Shift Timings: Lunch: 1:00 PM to 4:00 PM | Dinner: 7:00 PM to 10:00 PM.",
  "Outside decoration vendors & DJ sound systems are strictly NOT allowed inside the marquee.",
  "Vehicle parking inside/outside venue premises is at your own risk.",
  "Fireworks & pyrotechnics are strictly prohibited within or outside the marquee premises.",
  "Management is not responsible for any personal loss (e.g., mobile phones, purses, jewelry or valuables).",
  "Booking is only officially confirmed after depositing the advance payment; verbal holds are not valid."
];

export const OFFICIAL_SWEETS_OPTIONS = [
  { en: "Fruit Custard", ur: "فروٹ کسٹرڈ" },
  { en: "Kheer", ur: "کھیر" },
  { en: "Badami Firni", ur: "بادامی فرنی" },
  { en: "Ice Cream", ur: "آئس کریم" },
  { en: "Gulab Jamun", ur: "گلاب جامن" },
  { en: "Mutanjan", ur: "متنجن" },
  { en: "Zarda", ur: "زردہ" }
];

export const PACKAGES_DATA: PackagePlan[] = [
  {
    id: "option-1",
    optionNumber: "Option #1",
    name: "Chicken Banquet Option #1",
    urduName: "آپشن نمبر 1 (چکن مینو)",
    tagline: "Popular economy banquet setup with authentic Chicken Qorma / Karahi",
    pricePerHeadPkr: 2000,
    color: "border-slate-300 bg-slate-900/90 text-slate-100",
    items: [
      "Chicken Qorma / Chicken Karahi (چکن قورمہ / چکن کڑاہی)",
      "Chicken Biryani / Chicken Pulao (چکن بریانی / چکن پلاؤ)",
      "Fresh Green Salad Bar (فریش سلاد)",
      "Special Mint Raita (رائتہ)",
      "Tandoori Naan, Paratha & Roti (نان، پراٹھا، روٹی)",
      "Choice of 1 Sweet Dessert (کوئی ایک سویٹس)",
      "Cold Drinks 250ml (کولڈ ڈرنک)"
    ],
    urduItems: [
      "چکن قورمہ / چکن کڑاہی",
      "چکن بریانی / چکن پلاؤ",
      "فریش سلاد",
      "رائتہ",
      "نان، پراٹھا، روٹی",
      "سویٹس (کوئی ایک)",
      "کولڈ ڈرنک"
    ],
    includedServices: [
      "Standard Carpeted Hall Layout",
      "Round Table Seating & Linens",
      "Royal Stage Backdrop Setup",
      "Service Waiters & Supervisors",
      "Generators Backup Power"
    ]
  },
  {
    id: "option-2",
    optionNumber: "Option #2",
    name: "Beef Special Option #2",
    urduName: "آپشن نمبر 2 (بیف مینو)",
    tagline: "Rich & flavorful Beef Qorma or Beef Karahi with chicken biryani",
    pricePerHeadPkr: 2400,
    featured: true,
    color: "border-amber-400 bg-slate-900/90 text-amber-100",
    items: [
      "Beef Qorma / Beef Karahi (بیف قورمہ / بیف کڑاہی)",
      "Chicken Biryani / Chicken Pulao (چکن بریانی / چکن پلاؤ)",
      "Fresh Green Salad Bar (فریش سلاد)",
      "Special Mint Raita (رائتہ)",
      "Tandoori Naan, Paratha & Roti (نان، پراٹھا، روٹی)",
      "Choice of 1 Sweet Dessert (کوئی ایک سویٹس)",
      "Cold Drinks 250ml (کولڈ ڈرنک)"
    ],
    urduItems: [
      "بیف قورمہ / بیف کڑاہی",
      "چکن بریانی / چکن پلاؤ",
      "فریش سلاد",
      "رائتہ",
      "نان، پراٹھا، روٹی",
      "سویٹس (کوئی ایک)",
      "کولڈ ڈرنک"
    ],
    includedServices: [
      "Premium Floral Stage & Sofas",
      "Crystal Chandelier Ambiance",
      "Chiavari Seating Arrangement",
      "Bridal Suite Access",
      "Valet Parking Assistance"
    ]
  },
  {
    id: "option-3",
    optionNumber: "Option #3",
    name: "Mutton Royal Option #3",
    urduName: "آپشن نمبر 3 (مٹن مینو)",
    tagline: "Grand traditional wedding feast featuring tender Mutton Qorma or Karahi",
    pricePerHeadPkr: 3800,
    color: "border-yellow-500 bg-slate-900/90 text-yellow-100",
    items: [
      "Mutton Qorma / Mutton Karahi (مٹن قورمہ / مٹن کڑاہی)",
      "Chicken Biryani / Chicken Pulao (چکن بریانی / چکن پلاؤ)",
      "Fresh Green Salad Bar (فریش سلاد)",
      "Special Mint Raita (رائتہ)",
      "Tandoori Naan, Paratha & Roti (نان، پراٹھا، روٹی)",
      "Choice of 1 Sweet Dessert (کوئی ایک سویٹس)",
      "Cold Drinks 250ml (کولڈ ڈرنک)"
    ],
    urduItems: [
      "مٹن قورمہ / مٹن کڑاہی",
      "چکن بریانی / چکن پلاؤ",
      "فریش سلاد",
      "رائتہ",
      "نان، پراٹھا، روٹی",
      "سویٹس (کوئی ایک)",
      "کولڈ ڈرنک"
    ],
    includedServices: [
      "VIP Grand Floral Backdrop Stage",
      "4K Ultra HD LED Wall Backdrop",
      "Red Carpet Entrance Runway",
      "Executive Buffet Counter Layout",
      "Full Generator Power Backup"
    ]
  },
  {
    id: "option-4",
    optionNumber: "Option #4",
    name: "Mutton Kunna Grand Option #4",
    urduName: "آپشن نمبر 4 (مٹن کنہ سپیشل)",
    tagline: "The ultimate 5-star royal banquet with signature slow-cooked Mutton Kunna",
    pricePerHeadPkr: 4000,
    color: "border-emerald-500 bg-slate-900/90 text-emerald-100",
    items: [
      "Special Mutton Kunna (مٹن کنہ)",
      "Chicken Biryani / Chicken Pulao (چکن بریانی / چکن پلاؤ)",
      "Fresh Green Salad Bar (فریش سلاد)",
      "Special Mint Raita (رائتہ)",
      "Tandoori Naan, Paratha & Roti (نان، پراٹھا، روٹی)",
      "Choice of 1 Sweet Dessert (کوئی ایک سویٹس)",
      "Cold Drinks 250ml (کولڈ ڈرنک)"
    ],
    urduItems: [
      "مٹن کنہ",
      "چکن بریانی / چکن پلاؤ",
      "فریش سلاد",
      "رائتہ",
      "نان، پراٹھا، روٹی",
      "سویٹس (کوئی ایک)",
      "کولڈ ڈرنک"
    ],
    includedServices: [
      "Master Class Royal Setup & Decor",
      "Dedicated Floor Managers & Head Chefs",
      "Cold Fire Entry Sparks Entrance",
      "VIP Bridal Lounge Refreshments",
      "Uninterrupted Heavy Generator HVAC"
    ]
  }
];

export const MENU_ITEMS_CATALOG: MenuItem[] = [
  // Beverages & Drinks (مشروبات)
  { id: 'b-1', category: 'Beverages', name: 'Mineral Water 1.5L / 500ml', urduName: 'منرل واٹر', description: 'Chilled nestle mineral water bottles', priceDeltaPkr: 120 },
  { id: 'b-2', category: 'Beverages', name: 'Cold Drinks 1.5L / 250ml', urduName: 'کولڈ ڈرنک', description: 'Coca Cola, Pepsi, 7up, Sprite, Fanta', priceDeltaPkr: 250, isPopular: true },
  { id: 'b-3', category: 'Beverages', name: 'Tin Pack Soft Drink', urduName: 'ٹین پیک', description: 'Chilled canned carbonated soft drink', priceDeltaPkr: 140 },
  { id: 'b-4', category: 'Beverages', name: 'Nestle Juice Packets', urduName: 'نیسلے جوس', description: 'Assorted fruit juices (Mango, Orange, Guava)', priceDeltaPkr: 200 },
  { id: 'b-5', category: 'Beverages', name: 'Special Kashmiri Pink Chai', urduName: 'کشمیری چائے', description: 'Aromatic tea served with crushed pistachios & almonds', priceDeltaPkr: 150, isPopular: true },
  { id: 'b-6', category: 'Beverages', name: 'Hot & Sour Soup', urduName: 'ہاٹ اینڈ سار سوپ', description: 'Warm thick soup served with crackers', priceDeltaPkr: 200 },

  // Chicken Starters & BBQ (چکن اشیاء)
  { id: 'c-1', category: 'BBQ Station', name: 'Chicken Pakora', urduName: 'چکن پکوڑہ', description: 'Crispy deep fried spiced chicken pakoras', priceDeltaPkr: 300 },
  { id: 'c-2', category: 'BBQ Station', name: 'Live Chicken Steak Station', urduName: 'چکن سٹیک (لائیو)', description: 'Sizzling chicken steak cooked live on hot grill', priceDeltaPkr: 400, isPopular: true },
  { id: 'c-3', category: 'Main Course', name: 'Chicken Steam Roast', urduName: 'چکن سٹیم روسٹ', description: 'Whole spiced steamed chicken roast', priceDeltaPkr: 350 },
  { id: 'c-4', category: 'BBQ Station', name: 'Chicken Seekh Kabab', urduName: 'چکن سیخ کباب', description: 'Juicy spiced minced chicken kababs grilled on charcoal', priceDeltaPkr: 300, isPopular: true },
  { id: 'c-5', category: 'BBQ Station', name: 'Chicken Reshmi Kabab', urduName: 'چکن ریشمی کباب', description: 'Soft creamy chicken kababs', priceDeltaPkr: 300 },
  { id: 'c-6', category: 'BBQ Station', name: 'Chicken Rajasthani Boti', urduName: 'چکن راجستھانی بوٹی', description: 'Spicy marinated tender chicken tikka', priceDeltaPkr: 300 },
  { id: 'c-7', category: 'BBQ Station', name: 'Chicken Malai Boti', urduName: 'چکن ملائی بوٹی', description: 'Creamy cashew marinated chicken BBQ', priceDeltaPkr: 300, isPopular: true },
  { id: 'c-8', category: 'BBQ Station', name: 'Chicken Patakha Fry', urduName: 'چکن پٹاخہ فرائی', description: 'Fiery spiced fried chicken pieces', priceDeltaPkr: 350 },
  { id: 'c-9', category: 'BBQ Station', name: 'Chicken Tikka Boti', urduName: 'چکن تکہ بوٹی', description: 'Traditional charcoal grilled chicken boti', priceDeltaPkr: 300 },

  // International & Continental Chicken
  { id: 'c-10', category: 'Main Course', name: 'Chicken Afghani Boti', urduName: 'چکن افغانی بوٹی', description: 'Mild aromatic Afghani style chicken boti', priceDeltaPkr: 300 },
  { id: 'c-11', category: 'Starter', name: 'Thai Sweet Chili Chicken', urduName: 'تھائی سویٹ چلی چکن', description: 'Crispy chicken tossed in sweet chili sauce', priceDeltaPkr: 150 },
  { id: 'c-12', category: 'Main Course', name: 'Chicken Black Pepper', urduName: 'چکن بلیک پیپر', description: 'Wok tossed chicken in freshly ground black pepper sauce', priceDeltaPkr: 150 },
  { id: 'c-13', category: 'Main Course', name: 'Chicken Manchurian', urduName: 'چکن منچورین', description: 'Indo-Chinese chicken in sweet & sour gravy', priceDeltaPkr: 150 },

  // Grand Specialities & Roasts (سالم روسٹ و دیگر)
  { id: 'gr-1', category: 'Starter', name: 'Crispy French Fries Live Station', urduName: 'فرینچ فرائز', description: 'Fresh potato fries with seasoning dips', priceDeltaPkr: 'At Actual' },
  { id: 'gr-2', category: 'Starter', name: 'Jumbo Jhinga / Prawns Fry', urduName: 'جمبو جھینگا', description: 'Fresh jumbo prawns crispy fried with tartar sauce', priceDeltaPkr: 'At Actual' },
  { id: 'gr-3', category: 'Main Course', name: 'Whole Bakra Roast (Whole Goat Roast)', urduName: 'سالم بکرا روسٹ', description: 'Complete roasted whole goat stuffed with pulao (Serves 40-50 guests)', priceDeltaPkr: 65000, isPopular: true },
  { id: 'gr-4', category: 'Main Course', name: 'Special Mutton Roast Plate', urduName: 'مٹن روسٹ', description: 'Tender spiced roasted mutton leg pieces', priceDeltaPkr: 1800 },

  // Extra Sweets & Halwas (اضافی سویٹس و حلوہ جات)
  { id: 'sw-1', category: 'Dessert', name: 'Doodh Dulari', urduName: 'دودھ دلاری', description: 'Rich milk dessert with multi-color cham cham & fruit cocktail', priceDeltaPkr: 150, isPopular: true },
  { id: 'sw-2', category: 'Dessert', name: 'Special Gajar Ka Halwa', urduName: 'گاجر حلوہ', description: 'Warm carrot halwa enriched with khoya & nuts', priceDeltaPkr: 150 },
  { id: 'sw-3', category: 'Dessert', name: 'Anday Ka Halwa', urduName: 'انڈے کا حلوہ', description: 'Traditional egg halwa cooked in desi ghee', priceDeltaPkr: 200 },
  { id: 'sw-4', category: 'Dessert', name: 'Lab-e-Shireen', urduName: 'لب شیریں', description: 'Creamy custard jelly dessert with jelly cubes & pineapples', priceDeltaPkr: 150 }
];

export const GALLERY_IMAGES: GalleryItem[] = [
  {
    id: "g1",
    title: "Royal Grand Hall Floral Stage",
    category: "Stage Decor",
    image: marqueeInteriorImg,
    caption: "Magnificent red and white orchid stage decoration at Usman Grand Marquee."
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
    question: "What is the maximum guest capacity at Usman Grand Marquee?",
    answer: "Usman Grand Marquee features two main venues: Hall A (Usman Grand Marquee) accommodates up to 1,200 guests comfortably, while Hall B (Aesthetic Hall) accommodates 150 to 500 guests."
  },
  {
    question: "Where is Usman Grand Marquee located in Faisalabad?",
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
