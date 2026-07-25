export const ROUTES = {
    // Client Routes
    HOME: "/",
    PRODUCTS: "/products",
    PRODUCT_DETAIL: (id: string) => `/products/${id}`,
    ABOUT: "/about",
    CONTACT: "/contact",
    WISHLIST: "/wishlist",
    CART: "/cart",
    CHECKOUT: "/checkout",
    ACCOUNT: "/account",

    // Admin Routes
    ADMIN_DASHBOARD: "/admin",
    ADMIN_PRODUCTS: "/admin/products",
    ADMIN_ORDERS: "/admin/orders",
    ADMIN_CUSTOMERS: "/admin/customers",
    ADMIN_SETTINGS: "/admin/settings",
} as const;
