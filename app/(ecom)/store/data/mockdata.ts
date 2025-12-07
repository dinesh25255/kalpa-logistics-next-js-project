import { Vendor, Product, Collection, Review, Promotion } from "../types";

export const mockVendor: Vendor = {
  id: "vendor-001",
  name: "Himalayan Crafts",
  logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=200&h=200&fit=crop",
  banner:
    "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&h=400&fit=crop",
  rating: 4.8,
  reviewCount: 1247,
  followers: 12500,
  productCount: 456,
  isVerified: true,
  joinDate: "2021-03-15",
  description:
    "Welcome to Himalayan Crafts! We are passionate about bringing authentic Nepali handmade products to your doorstep. Our artisans create beautiful, sustainable crafts using traditional techniques passed down through generations. Every purchase supports local communities and preserves our cultural heritage.",
  businessInfo: {
    address: "Thamel, Kathmandu, Nepal",
    phone: "+977 1-4567890",
    email: "hello@himalayancrafts.com",
  },
  socialLinks: {
    facebook: "https://facebook.com/himalayancrafts",
    instagram: "https://instagram.com/himalayancrafts",
    tiktok: "https://tiktok.com/@himalayancrafts",
    youtube: "https://youtube.com/himalayancrafts",
  },
  policies: {
    shipping:
      "Free shipping on orders over Rs. 2000. Standard delivery takes 3-5 business days within Kathmandu Valley and 5-7 days for other locations.",
    returns:
      "We accept returns within 7 days of delivery. Items must be unused and in original packaging. Return shipping costs are borne by the customer unless the item is defective.",
    warranty:
      "All our handmade products come with a 30-day quality guarantee. If you find any manufacturing defects, we'll replace the item free of charge.",
    operatingHours:
      "Monday - Saturday: 10:00 AM - 7:00 PM\nSunday: 11:00 AM - 5:00 PM",
  },
};

export const mockProducts: Product[] = [
  {
    id: "prod-001",
    name: "Handwoven Dhaka Scarf",
    image:
      "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=400&h=400&fit=crop",
    price: 1250,
    originalPrice: 1500,
    rating: 4.9,
    reviewCount: 89,
    vendorId: "vendor-001",
    category: "Accessories",
    isBestSeller: true,
    discount: 17,
  },
  {
    id: "prod-002",
    name: "Singing Bowl Set",
    image:
      "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=400&h=400&fit=crop",
    price: 3500,
    rating: 4.8,
    reviewCount: 156,
    vendorId: "vendor-001",
    category: "Home & Living",
    isBestSeller: true,
  },
  {
    id: "prod-003",
    name: "Pashmina Shawl",
    image:
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&h=400&fit=crop",
    price: 4500,
    originalPrice: 5000,
    rating: 4.7,
    reviewCount: 234,
    vendorId: "vendor-001",
    category: "Accessories",
    discount: 10,
  },
  {
    id: "prod-004",
    name: "Thangka Painting - Buddha",
    image:
      "https://images.unsplash.com/photo-1609710228159-0fa9bd7c0827?w=400&h=400&fit=crop",
    price: 8500,
    rating: 5.0,
    reviewCount: 45,
    vendorId: "vendor-001",
    category: "Art & Decor",
    isNew: true,
  },
  {
    id: "prod-005",
    name: "Lokta Paper Journal",
    image:
      "https://images.unsplash.com/photo-1544816155-12df9643f363?w=400&h=400&fit=crop",
    price: 650,
    rating: 4.6,
    reviewCount: 78,
    vendorId: "vendor-001",
    category: "Stationery",
    isNew: true,
  },
  {
    id: "prod-006",
    name: "Felt Wool Slippers",
    image:
      "https://images.unsplash.com/photo-1582897085656-c636d006a246?w=400&h=400&fit=crop",
    price: 890,
    originalPrice: 1100,
    rating: 4.5,
    reviewCount: 167,
    vendorId: "vendor-001",
    category: "Footwear",
    discount: 19,
  },
  {
    id: "prod-007",
    name: "Brass Prayer Wheel",
    image:
      "https://images.unsplash.com/photo-1599420186946-7b6fb4e297f0?w=400&h=400&fit=crop",
    price: 2200,
    rating: 4.8,
    reviewCount: 92,
    vendorId: "vendor-001",
    category: "Spiritual",
  },
  {
    id: "prod-008",
    name: "Hemp Backpack",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
    price: 1800,
    rating: 4.7,
    reviewCount: 145,
    vendorId: "vendor-001",
    category: "Bags",
    isBestSeller: true,
  },
  {
    id: "prod-009",
    name: "Silver Tibetan Ring",
    image:
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=400&fit=crop",
    price: 1500,
    originalPrice: 1800,
    rating: 4.9,
    reviewCount: 78,
    vendorId: "vendor-001",
    category: "Jewelry",
    discount: 17,
  },
  {
    id: "prod-010",
    name: "Ceramic Tea Set",
    image:
      "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?w=400&h=400&fit=crop",
    price: 2800,
    rating: 4.6,
    reviewCount: 56,
    vendorId: "vendor-001",
    category: "Kitchen",
    isNew: true,
  },
  {
    id: "prod-011",
    name: "Wooden Carved Mask",
    image:
      "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=400&h=400&fit=crop",
    price: 3200,
    rating: 4.8,
    reviewCount: 34,
    vendorId: "vendor-001",
    category: "Art & Decor",
  },
  {
    id: "prod-012",
    name: "Incense Holder Set",
    image:
      "https://images.unsplash.com/photo-1600618528240-fb9fc964b853?w=400&h=400&fit=crop",
    price: 450,
    rating: 4.4,
    reviewCount: 189,
    vendorId: "vendor-001",
    category: "Home & Living",
  },
];

export const mockCollections: Collection[] = [
  {
    id: "col-001",
    name: "Handwoven Textiles",
    image:
      "https://images.unsplash.com/photo-1558171813-4c088753af8f?w=600&h=400&fit=crop",
    productCount: 45,
    vendorId: "vendor-001",
  },
  {
    id: "col-002",
    name: "Spiritual Essentials",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop",
    productCount: 32,
    vendorId: "vendor-001",
  },
  {
    id: "col-003",
    name: "Home Decor",
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=400&fit=crop",
    productCount: 67,
    vendorId: "vendor-001",
  },
  {
    id: "col-004",
    name: "Gift Sets",
    image:
      "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600&h=400&fit=crop",
    productCount: 28,
    vendorId: "vendor-001",
  },
  {
    id: "col-005",
    name: "Eco-Friendly Products",
    image:
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600&h=400&fit=crop",
    productCount: 54,
    vendorId: "vendor-001",
  },
  {
    id: "col-006",
    name: "Winter Collection",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&h=400&fit=crop",
    productCount: 38,
    vendorId: "vendor-001",
  },
];

export const mockReviews: Review[] = [
  {
    id: "rev-001",
    userId: "user-001",
    userName: "Priya Sharma",
    userAvatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    rating: 5,
    comment:
      "Absolutely beautiful craftsmanship! The singing bowl I ordered exceeded my expectations. The sound is pure and calming. Will definitely order again!",
    date: "2024-01-15",
    productName: "Singing Bowl Set",
    productImage:
      "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=100&h=100&fit=crop",
    helpful: 24,
  },
  {
    id: "rev-002",
    userId: "user-002",
    userName: "Rajesh Thapa",
    userAvatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    rating: 5,
    comment:
      "The pashmina shawl is incredibly soft and warm. Perfect for the winter season. The quality is outstanding and the packaging was very professional.",
    date: "2024-01-10",
    productName: "Pashmina Shawl",
    productImage:
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=100&h=100&fit=crop",
    helpful: 18,
  },
  {
    id: "rev-003",
    userId: "user-003",
    userName: "Anita Gurung",
    userAvatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    rating: 4,
    comment:
      "Great product and fast delivery. The dhaka scarf colors are vibrant and true to the photos. Only minor issue was a small delay in shipping.",
    date: "2024-01-08",
    productName: "Handwoven Dhaka Scarf",
    productImage:
      "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=100&h=100&fit=crop",
    helpful: 12,
  },
  {
    id: "rev-004",
    userId: "user-004",
    userName: "Suman Maharjan",
    userAvatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
    rating: 5,
    comment:
      "I've been buying from Himalayan Crafts for over a year now. Their products are always authentic and high-quality. The thangka painting is a masterpiece!",
    date: "2024-01-05",
    productName: "Thangka Painting - Buddha",
    productImage:
      "https://images.unsplash.com/photo-1609710228159-0fa9bd7c0827?w=100&h=100&fit=crop",
    helpful: 31,
  },
  {
    id: "rev-005",
    userId: "user-005",
    userName: "Maya Rai",
    userAvatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop",
    rating: 4,
    comment:
      "Love the hemp backpack! Very sturdy and eco-friendly. Perfect for daily use. The seller was also very responsive to my queries.",
    date: "2024-01-02",
    helpful: 9,
  },
];

export const mockPromotions: Promotion[] = [
  {
    id: "promo-001",
    title: "Winter Sale",
    description: "Up to 30% off on all winter accessories",
    image:
      "https://images.unsplash.com/photo-1607083206968-13611e3d76db?w=800&h=400&fit=crop",
    discount: 30,
    validUntil: "2024-02-28",
  },
  {
    id: "promo-002",
    title: "New Year Special",
    description: "Free shipping on orders above Rs. 1500",
    image:
      "https://images.unsplash.com/photo-1467810563316-b5476525c0f9?w=800&h=400&fit=crop",
    discount: 0,
    validUntil: "2024-01-31",
  },
];

export const categories = [
  "All",
  "Accessories",
  "Home & Living",
  "Art & Decor",
  "Stationery",
  "Footwear",
  "Spiritual",
  "Bags",
  "Jewelry",
  "Kitchen",
];

export const ratingBreakdown = {
  5: 856,
  4: 267,
  3: 89,
  2: 23,
  1: 12,
};
