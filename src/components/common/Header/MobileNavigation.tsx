import Link from "next/link";

import { ROUTES } from "@/src/constants/routes";
import { isValidArray } from "@/src/utils/globalHelpers";
import { SearchBar } from "./SearchBar";
import { NAVIGATION_ITEMS } from "@/src/config/navigation";

type MobileNavigationProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function MobileNavigation({ isOpen, onClose }: MobileNavigationProps) {
  if (!isOpen) return null;

  return (
    <div className="border-t bg-background px-4 py-5 shadow-lg md:hidden">
      <SearchBar />

      <nav className="mt-5 flex flex-col gap-4" aria-label="Mobile navigation">
        {isValidArray(NAVIGATION_ITEMS) &&
          NAVIGATION_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className="text-sm font-medium text-muted-foreground transition hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
      </nav>

      <div className="mt-6 grid grid-cols-3 gap-3 border-t pt-5">
        <Link
          href={ROUTES.WISHLIST}
          onClick={onClose}
          className="rounded-lg border p-3 text-center text-xs"
        >
          Wishlist
        </Link>

        <Link
          href={ROUTES.CART}
          onClick={onClose}
          className="rounded-lg border p-3 text-center text-xs"
        >
          Cart
        </Link>

        <Link
          href={ROUTES.ACCOUNT}
          onClick={onClose}
          className="rounded-lg border p-3 text-center text-xs"
        >
          Account
        </Link>
      </div>
    </div>
  );
}
