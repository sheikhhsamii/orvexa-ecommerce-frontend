import Link from "next/link";

import { BrandLogo } from "@/src/components/common/Brand/BrandLogo";
import { ROUTES } from "@/src/constants/routes";

export function Logo() {
  return (
    <Link
      href={ROUTES.HOME}
      className="transition-opacity hover:opacity-80"
      aria-label="Orvexa home"
    >
      <BrandLogo />
    </Link>
  );
}
