import type { Metadata } from "next";

const siteUrl = "https://orvexa.com";

export const siteConfig = {
  name: "Orvexa",
  description:
    "Discover premium fashion, electronics, home essentials, and more with Orvexa.",
  url: siteUrl,
  ogImage: `${siteUrl}/images/og-image.jpg`,
};

export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),

  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },

  description: siteConfig.description,

  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },

  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export const pageMetadata = {
  about: {
    title: "About",
    description:
      "Learn about Orvexa, our mission, values, and commitment to delivering a premium shopping experience.",
  },

  contact: {
    title: "Contact",
    description:
      "Get in touch with the Orvexa team for support, product inquiries, partnerships, or general questions.",
  },

  products: {
    title: "Products",
    description:
      "Browse our curated collection of premium products across multiple categories.",
  },

  categories: {
    title: "Categories",
    description:
      "Explore products by category and discover what Orvexa has to offer.",
  },

  cart: {
    title: "Shopping Cart",
    description:
      "Review your selected items and continue to a secure checkout.",
  },

  checkout: {
    title: "Checkout",
    description:
      "Complete your purchase securely with Orvexa.",
  },

  wishlist: {
    title: "Wishlist",
    description:
      "Save your favorite products and purchase them anytime.",
  },
};