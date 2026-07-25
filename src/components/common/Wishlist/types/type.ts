import type { ProductCardItem } from "@/src/components/common/ProductCard/types/type";

export type WishlistProduct = ProductCardItem & {
  availability: "In stock" | "Low stock";
};
