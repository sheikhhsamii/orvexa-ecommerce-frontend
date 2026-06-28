import Link from "next/link";
import { Heart, ShoppingCart, User } from "lucide-react";

import { ROUTES } from "@/src/constants/routes";

export function HeaderActions() {
  return (
    <div className="hidden items-center gap-4 md:flex">
      <Link href={ROUTES.WISHLIST} aria-label="Wishlist">
        <Heart className="size-5" />
      </Link>

      <Link href={ROUTES.CART} className="relative" aria-label="Cart">
        <ShoppingCart className="size-5" />
        <span className="absolute -right-2 -top-2 flex size-4 items-center justify-center rounded-full bg-foreground text-[10px] text-background">
          0
        </span>
      </Link>

      <Link href={ROUTES.ACCOUNT} aria-label="Account">
        <User className="size-5" />
      </Link>
    </div>
  );
}
