import { Armchair, Gamepad2, Headphones, House, Laptop, Monitor, Smartphone, Speaker } from "lucide-react";

import type { Category, Product, Review, Room } from "@/src/components/home/types/home";

export const categories: Category[] = [
  { label: "Electronics", icon: Monitor }, { label: "Audio", icon: Headphones }, { label: "Smart home", icon: House },
  { label: "Computing", icon: Laptop }, { label: "Mobiles", icon: Smartphone }, { label: "Lifestyle", icon: Armchair },
];

import { trendingProducts } from "@/src/data/products";

export { trendingProducts };


export const rooms: Room[] = [
  { label: "Living room", description: "Entertainment made easy", icon: Monitor }, { label: "Bedroom", description: "Unwind with smart comfort", icon: Speaker },
  { label: "Home office", description: "Focus without limits", icon: Laptop }, { label: "Gaming setup", description: "Level up your play", icon: Gamepad2 },
];

export const reviews: Review[] = [
  { quote: "Great quality and fast shipping. Highly recommend!", author: "Alex P.", role: "Verified customer" },
  { quote: "Love the product and the support team is amazing.", author: "Jamie L.", role: "Verified customer" },
  { quote: "Exactly what I needed. I will definitely shop here again.", author: "Taylor M.", role: "Verified customer" },
];

export const valuePoints: string[] = ["Great prices", "Quality you can trust", "Fast & free shipping", "Hassle-free returns"];
export const ratingStars: number[] = [1, 2, 3, 4, 5];
