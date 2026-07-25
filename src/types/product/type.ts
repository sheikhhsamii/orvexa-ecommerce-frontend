export type Product = {
  id: string;
  name: string;
  price: string;
  priceValue: number; // numeric value for sorting
  rating: string;
  reviewCount: string;
  imageSrc: string;
  imageAlt: string;
  imagePosition?: string;
  availability?: "In stock" | "Low stock";
  category: "Electronics" | "Audio" | "Smart home" | "Computing" | "Mobiles" | "Lifestyle";
  description: string;
  features: string[];
  specs: Record<string, string>;
};
