import type { Product } from "@/src/types/product/type";

export type ProductCardProps = {
  product: Product;
  addedProductIds?: string[];
  onAddToCart?: (productId: string) => void;
  onRemoveFromWishlist?: (productId: string) => void;
};

