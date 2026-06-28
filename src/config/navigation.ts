import { ROUTES } from "@/src/constants/routes";

export type NavigationItem = {
    label: string;
    href: string;
};

export const NAVIGATION_ITEMS: NavigationItem[] = [
    { label: "Home", href: ROUTES.HOME },
    { label: "About", href: ROUTES.ABOUT },
    { label: "Shop", href: ROUTES.SHOP },
    { label: "Contact", href: ROUTES.CONTACT },
];