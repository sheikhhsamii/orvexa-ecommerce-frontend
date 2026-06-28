import { ROUTES } from "@/src/constants/routes";

export type NavigationItem = {
    label: string;
    href: string;
};

export const NAVIGATION_ITEMS: NavigationItem[] = [
    { label: "Home", href: ROUTES.HOME },
    { label: "About", href: ROUTES.ABOUT },
    { label: "Products", href: ROUTES.PRODUCTS },
    { label: "Contact", href: ROUTES.CONTACT },
];