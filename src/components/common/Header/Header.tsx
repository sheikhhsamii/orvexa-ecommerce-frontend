"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { DesktopNavigation } from "./DesktopNavigation";
import { SearchBar } from "./SearchBar";
import { HeaderActions } from "./HeaderActions";
import { MobileNavigation } from "./MobileNavigation";

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  const handleToggleMenu = (): void => {
    setIsMobileMenuOpen((prevState: boolean) => !prevState);
  };

  const handleCloseMenu = (): void => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Logo />
        <DesktopNavigation />
        <div className="hidden lg:flex items-center gap-4">
          <SearchBar />
          <HeaderActions />
        </div>
        <button
          type="button"
          onClick={handleToggleMenu}
          className="inline-flex items-center justify-center rounded-md p-2 transition hover:bg-muted lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? (
            <X className="size-6" />
          ) : (
            <Menu className="size-6" />
          )}
        </button>
      </div>

      <MobileNavigation isOpen={isMobileMenuOpen} onClose={handleCloseMenu} />
    </header>
  );
}
