import Link from "next/link";

import { ROUTES } from "@/src/constants/routes";

export function Logo() {
  return (
    <Link
      href={ROUTES.HOME}
      className="text-2xl font-extrabold tracking-tight text-foreground"
      aria-label="Orvexa home"
    >
      Orvexa
    </Link>
  );
}