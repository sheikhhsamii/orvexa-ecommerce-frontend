import type { LucideIcon } from "lucide-react";

import type { Product as GlobalProduct } from "@/src/types/product/type";

export type Category = { label: string; icon: LucideIcon };

export type Product = GlobalProduct;

export type Room = { label: string; description: string; icon: LucideIcon };

export type Review = { quote: string; author: string; role: string };
