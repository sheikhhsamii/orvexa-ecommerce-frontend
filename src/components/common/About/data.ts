import type {
  AboutCategory,
  AboutStat,
  AboutStep,
  AboutValue,
} from "./types/type";

export const ABOUT_STATS: AboutStat[] = [
  { value: "25,000+", label: "Products curated from trusted tech brands" },
  { value: "24–48hr", label: "Fast, reliable delivery to most locations" },
  { value: "4.8/5", label: "Average customer rating from verified reviews" },
];

export const ABOUT_VALUES: AboutValue[] = [
  {
    title: "Curated tech",
    description: "Handpicked products from trusted brands you know and depend on.",
    icon: "badge",
    imageSrc: "/images/about/hero-tech.png",
    imageAlt: "Camera and laptop from the curated technology collection",
  },
  {
    title: "Secure delivery",
    description: "Carefully packed and shipped fast with full order protection.",
    icon: "package",
    imageSrc: "/images/about/hero-tech.png",
    imageAlt: "Technology products ready for secure delivery",
  },
  {
    title: "Expert support",
    description: "Real tech experts ready to help before and after your purchase.",
    icon: "headphones",
    imageSrc: "/images/about/workstation-tech.png",
    imageAlt: "Headphones and desktop technology setup",
  },
];

export const ABOUT_STEPS: AboutStep[] = [
  {
    title: "Test performance",
    description: "We review performance, reliability, and real-world use.",
    icon: "scan",
    imageSrc: "/images/about/workstation-tech.png",
    imageAlt: "Technology workstation used for product testing",
  },
  {
    title: "Evaluate specs",
    description: "We compare features, compatibility, and customer feedback.",
    icon: "shield",
    imageSrc: "/images/about/hero-tech.png",
    imageAlt: "Laptop used for product specification evaluation",
  },
  {
    title: "Curate the best",
    description: "Only high-performing products make our collection.",
    icon: "sparkles",
    imageSrc: "/images/about/hero-tech.png",
    imageAlt: "Headphones selected for the Orvexa collection",
  },
  {
    title: "Deliver with care",
    description: "Secure packaging and fast delivery to your door.",
    icon: "truck",
    imageSrc: "/images/about/smart-tech-banner.png",
    imageAlt: "Technology products prepared for delivery",
  },
];

export const ABOUT_CATEGORIES: AboutCategory[] = [
  {
    title: "Laptops",
    description: "Performance for work and play.",
    icon: "laptop",
    imageSrc: "/images/about/hero-tech.png",
    imageAlt: "Laptop from the Orvexa collection",
  },
  {
    title: "Audio",
    description: "Sound that moves with you.",
    icon: "audio",
    imageSrc: "/images/about/hero-tech.png",
    imageAlt: "Over-ear headphones from the Orvexa collection",
  },
  {
    title: "Smart Home",
    description: "Smarter spaces, simpler days.",
    icon: "smart-home",
    imageSrc: "/images/about/smart-tech-banner.png",
    imageAlt: "Smart home technology setup",
  },
  {
    title: "Gaming",
    description: "Built for every level up.",
    icon: "gaming",
    imageSrc: "/images/about/smart-tech-banner.png",
    imageAlt: "Gaming technology setup",
  },
];
