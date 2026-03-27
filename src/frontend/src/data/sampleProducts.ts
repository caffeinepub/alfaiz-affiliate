export interface SampleProduct {
  id: string;
  title: string;
  originalPrice: number;
  discountedPrice: number;
  discountPercent: number;
  store: "Amazon" | "Flipkart" | "Myntra" | "Pinterest";
  imageUrl: string;
  isFeatured: boolean;
  category: "Fashion" | "Electronics" | "Beauty" | "Home" | "Trending";
  rating: number;
  affiliateLink: string;
  reviewCount: number;
  description: string;
}

export const SAMPLE_PRODUCTS: SampleProduct[] = [
  {
    id: "1",
    title: "Boat Airdopes 141 TWS Earbuds",
    originalPrice: 2999,
    discountedPrice: 999,
    discountPercent: 67,
    store: "Amazon",
    imageUrl: "/assets/generated/product-boat-airdopes.dim_400x400.png",
    isFeatured: true,
    category: "Electronics",
    rating: 4.5,
    affiliateLink: "https://www.amazon.in/dp/B0BQ8XM8J4",
    reviewCount: 12400,
    description:
      "True wireless earbuds with 42H playtime, BEAST Mode, ENx Technology",
  },
  {
    id: "2",
    title: "Roadster Men's Slim Fit Jeans",
    originalPrice: 1999,
    discountedPrice: 799,
    discountPercent: 60,
    store: "Myntra",
    imageUrl: "/assets/generated/product-roadster-jeans.dim_400x400.png",
    isFeatured: true,
    category: "Fashion",
    rating: 4.3,
    affiliateLink: "https://www.myntra.com/jeans",
    reviewCount: 5820,
    description:
      "Classic slim fit blue denim jeans, mid-rise, 5-pocket styling",
  },
  {
    id: "3",
    title: "Philips Hair Dryer with Diffuser",
    originalPrice: 1500,
    discountedPrice: 899,
    discountPercent: 40,
    store: "Flipkart",
    imageUrl: "/assets/generated/product-hair-dryer.dim_400x400.png",
    isFeatured: true,
    category: "Beauty",
    rating: 4.2,
    affiliateLink: "https://www.flipkart.com/philips-hair-dryer",
    reviewCount: 3100,
    description: "1200W hair dryer with cool shot button and 2 speed settings",
  },
  {
    id: "4",
    title: "Borosil Glass Set of 6 (300ml)",
    originalPrice: 1200,
    discountedPrice: 699,
    discountPercent: 42,
    store: "Amazon",
    imageUrl: "/assets/generated/product-borosil-glass.dim_400x400.png",
    isFeatured: false,
    category: "Home",
    rating: 4.4,
    affiliateLink: "https://www.amazon.in/borosil-glass-set",
    reviewCount: 8750,
    description: "Premium borosilicate glass tumbler set, dishwasher safe",
  },
  {
    id: "5",
    title: "Nike Air Zoom Running Shoes",
    originalPrice: 5999,
    discountedPrice: 2999,
    discountPercent: 50,
    store: "Myntra",
    imageUrl: "/assets/generated/product-nike-shoes.dim_400x400.png",
    isFeatured: true,
    category: "Fashion",
    rating: 4.7,
    affiliateLink: "https://www.myntra.com/nike-running-shoes",
    reviewCount: 9200,
    description: "Lightweight men's running shoes with Zoom Air cushioning",
  },
  {
    id: "6",
    title: "Samsung 65W USB-C Super Fast Charger",
    originalPrice: 899,
    discountedPrice: 449,
    discountPercent: 50,
    store: "Flipkart",
    imageUrl: "/assets/generated/product-samsung-charger.dim_400x400.png",
    isFeatured: false,
    category: "Electronics",
    rating: 4.1,
    affiliateLink: "https://www.flipkart.com/samsung-65w-charger",
    reviewCount: 4300,
    description: "65W PD charger compatible with Samsung, Apple, and more",
  },
  {
    id: "7",
    title: "Lakme 9 to 5 Vitamin C Face Serum",
    originalPrice: 799,
    discountedPrice: 399,
    discountPercent: 50,
    store: "Myntra",
    imageUrl: "/assets/generated/product-lakme-serum.dim_400x400.png",
    isFeatured: true,
    category: "Beauty",
    rating: 4.6,
    affiliateLink: "https://www.myntra.com/lakme-face-serum",
    reviewCount: 6700,
    description: "Vitamin C serum with niacinamide for bright, glowing skin",
  },
  {
    id: "8",
    title: "Handcrafted Wooden Wall Art Mandala",
    originalPrice: 2500,
    discountedPrice: 1299,
    discountPercent: 48,
    store: "Amazon",
    imageUrl: "/assets/generated/product-wooden-wall-art.dim_400x400.png",
    isFeatured: false,
    category: "Home",
    rating: 4.3,
    affiliateLink: "https://www.amazon.in/wooden-wall-art-mandala",
    reviewCount: 2100,
    description: "Hand-carved teak wood mandala art, 18 inch diameter",
  },
];

export const CATEGORIES = [
  "All",
  "Fashion",
  "Electronics",
  "Beauty",
  "Home",
  "Trending",
] as const;
export type Category = (typeof CATEGORIES)[number];

export const STORES = [
  { name: "Amazon", color: "#FF9900", bg: "#FFF3E0" },
  { name: "Flipkart", color: "#2874F0", bg: "#E3F2FD" },
  { name: "Myntra", color: "#FF3F6C", bg: "#FCE4EC" },
  { name: "Pinterest", color: "#E60023", bg: "#FFEBEE" },
  { name: "Nike", color: "#111111", bg: "#F5F5F5" },
  { name: "AJIO", color: "#1A1A1A", bg: "#FAFAFA" },
] as const;

export const PINTEREST_TRENDING = [
  {
    id: "p1",
    title: "Summer Outfit Ideas",
    subtitle: "Fresh styles for the season",
    imageUrl: "/assets/generated/product-roadster-jeans.dim_400x400.png",
    height: 280,
    saves: "2.3M",
  },
  {
    id: "p2",
    title: "Top Tech Gadgets 2025",
    subtitle: "Must-have electronics",
    imageUrl: "/assets/generated/product-boat-airdopes.dim_400x400.png",
    height: 220,
    saves: "1.8M",
  },
  {
    id: "p3",
    title: "Sneaker Trends",
    subtitle: "Nike & Adidas picks",
    imageUrl: "/assets/generated/product-nike-shoes.dim_400x400.png",
    height: 260,
    saves: "3.1M",
  },
  {
    id: "p4",
    title: "Skincare Routine",
    subtitle: "Glow up with these picks",
    imageUrl: "/assets/generated/product-lakme-serum.dim_400x400.png",
    height: 200,
    saves: "4.2M",
  },
  {
    id: "p5",
    title: "Home Decor Inspo",
    subtitle: "Cozy living room ideas",
    imageUrl: "/assets/generated/product-wooden-wall-art.dim_400x400.png",
    height: 240,
    saves: "1.5M",
  },
  {
    id: "p6",
    title: "Beauty Haul Picks",
    subtitle: "Best deals this week",
    imageUrl: "/assets/generated/product-hair-dryer.dim_400x400.png",
    height: 200,
    saves: "2.7M",
  },
];
