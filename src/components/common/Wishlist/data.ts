import type { WishlistProduct } from "./types/type";

export const WISHLIST_PRODUCTS: WishlistProduct[] = [
  { id: "apex-laptop", name: "Apex 16 Pro Laptop", price: "$1,299.00", rating: "5.0", reviewCount: "128", imageSrc: "/images/about/hero-tech.png", imageAlt: "Apex laptop with a blue display", imagePosition: "object-[58%_center]", availability: "In stock" },
  { id: "soundmax-headphones", name: "SoundMax Elite Headphones", price: "$199.99", rating: "4.9", reviewCount: "94", imageSrc: "/images/about/hero-tech.png", imageAlt: "Black over-ear wireless headphones", imagePosition: "object-[88%_18%]", availability: "In stock" },
  { id: "orvexa-fit", name: "Orvexa Fit 3 Smartwatch", price: "$149.99", rating: "4.8", reviewCount: "67", imageSrc: "/images/about/hero-tech.png", imageAlt: "Black smartwatch from the Orvexa collection", imagePosition: "object-[84%_66%]", availability: "In stock" },
  { id: "vision-camera", name: "Vision X1 Mirrorless Camera", price: "$899.00", rating: "4.9", reviewCount: "53", imageSrc: "/images/about/hero-tech.png", imageAlt: "Mirrorless camera from the Orvexa collection", imagePosition: "object-[88%_90%]", availability: "Low stock" },
  { id: "echo-buds", name: "Echo Buds 2 Wireless Earbuds", price: "$89.99", rating: "4.8", reviewCount: "112", imageSrc: "/images/about/smart-tech-banner.png", imageAlt: "Wireless audio devices in a smart technology setup", imagePosition: "object-[43%_75%]", availability: "In stock" },
  { id: "strike-keyboard", name: "Strike RGB Mechanical Keyboard", price: "$129.99", rating: "4.9", reviewCount: "78", imageSrc: "/images/about/workstation-tech.png", imageAlt: "Mechanical keyboard on a desktop technology setup", imagePosition: "object-[52%_82%]", availability: "In stock" },
];

export const RECENTLY_VIEWED_PRODUCTS: WishlistProduct[] = [
  { id: "nova-mouse", name: "Nova X Gaming Mouse", price: "$49.99", rating: "4.8", reviewCount: "41", imageSrc: "/images/about/workstation-tech.png", imageAlt: "Gaming mouse from a desktop setup", imagePosition: "object-[62%_86%]", availability: "In stock" },
  { id: "vault-ssd", name: "Vault 1TB Portable SSD", price: "$109.99", rating: "4.7", reviewCount: "36", imageSrc: "/images/about/workstation-tech.png", imageAlt: "Portable storage device on a technology desk", imagePosition: "object-[40%_82%]", availability: "In stock" },
  { id: "edge-monitor", name: "Edge 27-inch QHD Monitor", price: "$249.99", rating: "4.9", reviewCount: "59", imageSrc: "/images/about/workstation-tech.png", imageAlt: "Wide monitor with blue display", imagePosition: "object-[47%_38%]", availability: "In stock" },
  { id: "orbit-router", name: "Orbit AX3000 Wi-Fi Router", price: "$79.99", rating: "4.8", reviewCount: "33", imageSrc: "/images/about/smart-tech-banner.png", imageAlt: "Connected smart technology workspace", imagePosition: "object-[65%_65%]", availability: "In stock" },
  { id: "elevate-stand", name: "Elevate Laptop Stand", price: "$39.99", rating: "4.8", reviewCount: "28", imageSrc: "/images/about/hero-tech.png", imageAlt: "Laptop from the Orvexa technology collection", imagePosition: "object-[60%_70%]", availability: "In stock" },
];
