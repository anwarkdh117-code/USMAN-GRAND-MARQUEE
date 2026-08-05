export interface HallInfo {
  id: string;
  name: string;
  title: string;
  capacity: string;
  minGuests: number;
  maxGuests: number;
  area: string;
  description: string;
  features: string[];
  image: string;
  accentColor: string;
}

export interface MenuItem {
  id: string;
  category: 'Starter' | 'Main Course' | 'BBQ Station' | 'Breads' | 'Dessert' | 'Beverages';
  name: string;
  urduName?: string;
  description: string;
  isPopular?: boolean;
  priceDeltaPkr: number | 'At Actual';
}

export interface PackagePlan {
  id: string;
  optionNumber: string;
  name: string;
  urduName?: string;
  tagline: string;
  pricePerHeadPkr: number;
  featured?: boolean;
  color: string;
  items: string[];
  urduItems?: string[];
  includedServices: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Baraat' | 'Valima' | 'Mehndi' | 'Stage Decor' | 'Buffet';
  image: string;
  caption: string;
}

export interface AiPlanResponse {
  summary: string;
  estimatedCostPkr: number;
  costPerHeadPkr: number;
  recommendedHall: string;
  suggestedMenu: string[];
  decorTheme: string;
  proTips: string[];
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  badge?: string;
  stats?: string;
  rating: number;
  timeAgo: string;
  text: string;
  avatarColor: string;
}

export interface BookingInquiryData {
  id?: string;
  name: string;
  phone: string;
  email?: string;
  eventType: string;
  eventDate: string;
  timeSlot: 'Lunch' | 'Dinner';
  guestCount: number;
  selectedPackage: string;
  estimatedTotal: number;
  specialRequests?: string;
  status?: 'Pending' | 'Confirmed' | 'Contacted';
  createdAt?: string;
}
