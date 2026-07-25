import Link from "next/link";
import { Camera, Headphones, Mail, MapPin, Phone, Send } from "lucide-react";

import { BrandLogo } from "@/src/components/common/Brand/BrandLogo";
import { ROUTES } from "@/src/constants/routes";
import { isValidArray } from "@/src/utils/globalHelpers";

const shopLinks = [
  { label: "All products", href: ROUTES.PRODUCTS },
  { label: "New arrivals", href: ROUTES.PRODUCTS },
  { label: "Best sellers", href: ROUTES.PRODUCTS },
  { label: "Wishlist", href: ROUTES.WISHLIST },
];

const companyLinks = [
  { label: "About Orvexa", href: ROUTES.ABOUT },
  { label: "Contact us", href: ROUTES.CONTACT },
  { label: "My account", href: ROUTES.ACCOUNT },
  { label: "Shopping cart", href: ROUTES.CART },
];

const Footer = () => {
  return (
    <footer
      className="mt-16 border-t border-footer-border bg-footer text-footer-foreground"
      aria-labelledby="footer-heading"
    >
      <h2 id="footer-heading" className="sr-only">
        Orvexa footer
      </h2>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-2">
            <Link
              href={ROUTES.HOME}
              className="transition-opacity hover:opacity-80"
              aria-label="Orvexa home"
            >
              <BrandLogo variant="inverse" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-footer-muted">
              Thoughtfully selected essentials for every part of your life. Shop
              with confidence and discover something you will love.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex size-10 items-center justify-center rounded-full border border-footer-border bg-footer-surface text-footer-muted transition hover:border-primary hover:bg-primary hover:text-primary-foreground"
                aria-label="Follow Orvexa on Instagram"
              >
                <Camera className="size-4" />
              </a>
              <Link
                href={ROUTES.CONTACT}
                className="inline-flex size-10 items-center justify-center rounded-full border border-footer-border bg-footer-surface text-footer-muted transition hover:border-primary hover:bg-primary hover:text-primary-foreground"
                aria-label="Contact Orvexa"
              >
                <Mail className="size-4" />
              </Link>
            </div>
          </div>

          <FooterLinkGroup title="Shop" links={shopLinks} />
          <FooterLinkGroup title="Company" links={companyLinks} />

          <div>
            <h3 className="text-sm font-semibold text-footer-foreground">Need help?</h3>
            <ul className="mt-4 space-y-3 text-sm text-footer-muted">
              <li className="flex gap-3">
                <Headphones className="mt-0.5 size-4 shrink-0" />
                <span>Friendly support, Monday to Friday.</span>
              </li>
              <li>
                <a
                  className="flex items-center gap-3 transition hover:text-primary"
                  href="mailto:hello@orvexa.com"
                >
                  <Mail className="size-4 shrink-0" />
                  hello@orvexa.com
                </a>
              </li>
              <li>
                <a
                  className="flex items-center gap-3 transition hover:text-primary"
                  href="tel:+15550197868"
                >
                  <Phone className="size-4 shrink-0" />
                  +1 (555) 019-7868
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 grid gap-6 rounded-2xl border border-footer-border bg-footer-surface p-6 sm:p-7 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h3 className="text-base font-semibold text-footer-foreground">Stay in the loop</h3>
            <p className="mt-1 text-sm text-footer-muted">
              New collections, exclusive offers, and more—straight to your inbox.
            </p>
          </div>
          <form className="flex w-full max-w-md gap-2" action="#" method="post">
            <label htmlFor="footer-email" className="sr-only">
              Email address
            </label>
            <input
              id="footer-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="Email address"
              className="min-w-0 flex-1 rounded-lg border border-footer-border bg-background px-3 py-2.5 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary"
              required
            />
            <button
              type="submit"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-footer-foreground"
            >
              <span className="hidden sm:inline">Subscribe</span>
              <Send className="size-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-footer-border bg-footer-bottom">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 text-center text-xs text-footer-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:text-left lg:px-8">
          <p>© {new Date().getFullYear()} Orvexa. All rights reserved.</p>
          <div className="flex items-center justify-center gap-4 sm:justify-end">
            <Link href={ROUTES.CONTACT} className="transition hover:text-footer-foreground">
              Privacy
            </Link>
            <Link href={ROUTES.CONTACT} className="transition hover:text-footer-foreground">
              Terms
            </Link>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-3.5" /> Shipping worldwide
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

function FooterLinkGroup({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-footer-foreground">{title}</h3>
      <ul className="mt-4 space-y-3">
        {isValidArray(links) &&
          links.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className="text-sm text-footer-muted transition hover:text-primary"
              >
                {link.label}
              </Link>
            </li>
          ))}
      </ul>
    </div>
  );
}

export default Footer;
