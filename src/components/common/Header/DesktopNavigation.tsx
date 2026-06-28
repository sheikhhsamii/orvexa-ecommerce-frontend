import Link from "next/link";

import { isValidArray } from "@/src/utils/globalHelpers";
import { NAVIGATION_ITEMS } from "@/src/config/navigation";

export function DesktopNavigation() {
  return (
    <nav
      className="hidden items-center gap-7 lg:flex"
      aria-label="Main navigation"
    >
      {isValidArray(NAVIGATION_ITEMS) &&
        NAVIGATION_ITEMS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="text-sm font-medium text-muted-foreground transition hover:text-foreground"
          >
            {item.label}
          </Link>
        ))}
    </nav>
  );
}
