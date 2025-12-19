export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  description: string;
  images: string[];
  inStock: boolean;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Premium Protein Rich Paneer",
    price: 0,
    originalPrice: 399,
    image: "/Product2.png",
    category: "Electronics",
    rating: 4.8,
    reviews: 324,
    description: "Experience the rich taste and high protein content of our premium paneer, crafted from the finest ingredients for your culinary delights.",
    images: [
      "/Product2.png",
      "/Product2.png",
    ],
    inStock: true,
  },
  {
    id: 2,
    name: "Soft & Creamy Tofu – Fresh, Nutritious & Perfectly Smooth",
    price: 0,
    image: "/Product1.png",
    category: "Accessories",
    rating: 4.9,
    reviews: 512,
    description: "Soft and creamy tofu, fresh and nutritious, perfect for a variety of dishes. Crafted with care to ensure a smooth texture and rich flavor.",
    images: [
      "/Product1.png",
      // "/Product2.png",
      // "/Product2.png",
      "/Product1.png",
    ],
    inStock: true,
  },
  // {
  //   id: 3,
  //   name: "Smart Fitness Tracker",
  //   price: 179,
  //   originalPrice: 229,
  //   image: "/Product2.png",
  //   category: "Electronics",
  //   rating: 4.7,
  //   reviews: 287,
  //   description: "Track your fitness goals with precision. Heart rate monitoring, sleep tracking, and 7-day battery life.",
  //   images: [
  //     "/Product2.png",
  //     "/Product2.png",
  //     "/Product1.png",
  //   ],
  //   inStock: true,
  // },
  // {
  //   id: 4,
  //   name: "Designer Sunglasses",
  //   price: 159,
  //   image: "/Product1.png",
  //   category: "Accessories",
  //   rating: 4.6,
  //   reviews: 198,
  //   description: "Protect your eyes in style. UV400 protection, polarized lenses, and premium frame materials.",
  //   images: [
  //     "/Product1.png",
  //     "/Product2.png",
  //     "/Product1.png",
  //   ],
  //   inStock: true,
  // },
  // {
  //   id: 5,
  //   name: "Premium Leather Backpack",
  //   price: 349,
  //   originalPrice: 449,
  //   image: "/Product2.png",
  //   category: "Fashion",
  //   rating: 4.9,
  //   reviews: 445,
  //   description: "Crafted from genuine Italian leather. Spacious compartments, laptop sleeve, and timeless design.",
  //   images: [
  //     "/Product2.png",
  //     "/Product2.png",
  //     "/Product1.png",
  //   ],
  //   inStock: true,
  // },
  // {
  //   id: 6,
  //   name: "Wireless Charging Pad",
  //   price: 49,
  //   image: "/Product2.png",
  //   category: "Electronics",
  //   rating: 4.5,
  //   reviews: 156,
  //   description: "Fast wireless charging for all compatible devices. Sleek design with LED indicator.",
  //   images: [
  //     "/Product2.png",
  //     "/Product2.png",
  //     "/Product1.png",
  //   ],
  //   inStock: true,
  // },
  // {
  //   id: 7,
  //   name: "Minimalist Desk Lamp",
  //   price: 129,
  //   image: "/Product1.png",
  //   category: "Home",
  //   rating: 4.8,
  //   reviews: 223,
  //   description: "Modern design meets functionality. Adjustable brightness, color temperature control, and USB charging port.",
  //   images: [
  //     "/Product1.png",
  //     "/Product2.png",
  //     "/Product1.png",
  //   ],
  //   inStock: true,
  // },
 
];

export const categories = [
  { name: "Electronics", count: 4 },
  { name: "Fashion", count: 2 },
  { name: "Home", count: 2 },
  { name: "Accessories", count: 2 },
];


