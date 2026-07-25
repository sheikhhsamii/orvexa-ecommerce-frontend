import type { Product } from "@/src/types/product/type";

export const allProducts: Product[] = [
  {
    id: "earbuds",
    name: "Wireless Earbuds Pro",
    price: "$79.99",
    priceValue: 79.99,
    rating: "4.9",
    reviewCount: "1,256",
    imageSrc: "/images/home/hero-tech.png",
    imageAlt: "Wireless earbuds from the Orvexa collection",
    imagePosition: "object-[62%_92%]",
    availability: "In stock",
    category: "Audio",
    description: "Experience pure, uninterrupted sound with the Wireless Earbuds Pro. Featuring active noise cancellation and a comfortable, ergonomic fit for all-day listening.",
    features: [
      "Active Noise Cancellation (ANC)",
      "Up to 24 hours of battery life with charging case",
      "Water and sweat resistant (IPX4)",
      "Touch controls for playback and calls"
    ],
    specs: {
      "Bluetooth": "Version 5.2",
      "Battery": "6 hours (earbuds), 18 hours (case)",
      "Weight": "4.5g per earbud",
      "Charging": "USB-C, Qi Wireless"
    }
  },
  {
    id: "watch",
    name: "Smart Watch Series 5",
    price: "$129.99",
    priceValue: 129.99,
    rating: "4.8",
    reviewCount: "843",
    imageSrc: "/images/home/hero-tech.png",
    imageAlt: "Smartwatch from the Orvexa collection",
    imagePosition: "object-[67%_81%]",
    availability: "In stock",
    category: "Electronics",
    description: "Stay connected, active, and healthy with the Smart Watch Series 5. With advanced fitness tracking and seamless smartphone integration.",
    features: [
      "Always-On Retina display",
      "Heart rate and blood oxygen monitoring",
      "Built-in GPS",
      "Swimproof design"
    ],
    specs: {
      "Display": "1.78 inch OLED",
      "Battery Life": "Up to 18 hours",
      "Water Resistance": "50 meters",
      "Compatibility": "iOS and Android"
    }
  },
  {
    id: "speaker",
    name: "Portable Speaker",
    price: "$89.99",
    priceValue: 89.99,
    rating: "4.8",
    reviewCount: "642",
    imageSrc: "/images/home/campaign-setup.png",
    imageAlt: "Portable speaker in a technology setup",
    imagePosition: "object-[97%_78%]",
    availability: "In stock",
    category: "Audio",
    description: "Bring the party anywhere with this rugged, waterproof portable speaker. Delivers massive sound and deep bass in a compact design.",
    features: [
      "360-degree immersive sound",
      "IP67 waterproof and dustproof",
      "Connect multiple speakers",
      "Built-in microphone for calls"
    ],
    specs: {
      "Playtime": "Up to 12 hours",
      "Charging Time": "2.5 hours",
      "Bluetooth Range": "33 feet (10m)",
      "Output Power": "20W"
    }
  },
  {
    id: "camera",
    name: "Ultra HD Webcam",
    price: "$69.99",
    priceValue: 69.99,
    rating: "4.8",
    reviewCount: "512",
    imageSrc: "/images/home/room-collection.png",
    imageAlt: "Webcam in a modern technology workspace",
    imagePosition: "object-[74%_52%]",
    availability: "Low stock",
    category: "Computing",
    description: "Look your best in every video call. The Ultra HD Webcam offers crystal-clear 4K resolution, auto-focus, and built-in noise-canceling microphones.",
    features: [
      "4K Ultra HD video calling",
      "Autofocus and light correction",
      "Dual omnidirectional mics",
      "Privacy shutter included"
    ],
    specs: {
      "Resolution": "4K at 30fps / 1080p at 60fps",
      "Field of View": "90 degrees",
      "Connection": "USB-C",
      "Mount": "Universal clip and tripod thread"
    }
  },
  {
    id: "tablet",
    name: "Tablet 10.1\"",
    price: "$179.99",
    priceValue: 179.99,
    rating: "4.9",
    reviewCount: "754",
    imageSrc: "/images/home/campaign-setup.png",
    imageAlt: "Tablet in a premium technology collection",
    imagePosition: "object-[62%_42%]",
    availability: "In stock",
    category: "Computing",
    description: "Work, play, and create on the go with the versatile 10.1-inch Tablet. Features a stunning display and powerful processor for all your daily tasks.",
    features: [
      "10.1-inch FHD display",
      "Octa-core processor",
      "Dual stereo speakers",
      "Expandable storage via microSD"
    ],
    specs: {
      "Storage": "64GB / 128GB",
      "RAM": "4GB",
      "OS": "Android 13",
      "Battery": "7000mAh"
    }
  },
  {
    id: "console",
    name: "Wireless Controller",
    price: "$59.99",
    priceValue: 59.99,
    rating: "4.7",
    reviewCount: "271",
    imageSrc: "/images/home/hero-tech.png",
    imageAlt: "Wireless controller from the Orvexa collection",
    imagePosition: "object-[79%_45%]",
    availability: "In stock",
    category: "Electronics",
    description: "Elevate your gaming with this ergonomic wireless controller. Experience immersive haptic feedback, adaptive triggers, and precise control.",
    features: [
      "Advanced haptic feedback",
      "Dynamic adaptive triggers",
      "Built-in microphone and headset jack",
      "Textured grip for comfort"
    ],
    specs: {
      "Connectivity": "Bluetooth 5.1, USB-C",
      "Battery Life": "Up to 10 hours",
      "Compatibility": "PC, Console, Mobile",
      "Weight": "280g"
    }
  }
];

export const trendingProducts = allProducts.slice(0, 6);

export function getProductById(id: string): Product | undefined {
  return allProducts.find(product => product.id === id);
}
