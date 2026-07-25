"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  BarChart3, 
  Box, 
  LayoutDashboard, 
  LogOut, 
  Settings, 
  ShoppingCart, 
  Users 
} from "lucide-react";

import { ROUTES } from "@/src/constants/routes";

const adminNav = [
  { name: "Dashboard", href: ROUTES.ADMIN_DASHBOARD, icon: LayoutDashboard },
  { name: "Products", href: ROUTES.ADMIN_PRODUCTS, icon: Box },
  { name: "Orders", href: ROUTES.ADMIN_ORDERS, icon: ShoppingCart },
  { name: "Customers", href: ROUTES.ADMIN_CUSTOMERS, icon: Users },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen bg-[#f4f6fb]">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-slate-950 text-slate-300">
        <div className="flex h-16 shrink-0 items-center px-6">
          <Link href={ROUTES.ADMIN_DASHBOARD} className="flex items-center gap-2 text-white">
            <span className="grid size-8 place-items-center rounded-xl bg-primary text-primary-foreground">
              <Box className="size-5" />
            </span>
            <span className="font-heading text-xl font-bold tracking-tight">Orvexa Admin</span>
          </Link>
        </div>

        <nav className="flex flex-1 flex-col gap-1 px-3 py-6">
          <p className="px-3 text-xs font-bold tracking-[0.15em] text-slate-500 uppercase">Menu</p>
          <div className="mt-2 space-y-1">
            {adminNav.map((item) => {
              const isActive = pathname === item.href || (pathname.startsWith(item.href) && item.href !== ROUTES.ADMIN_DASHBOARD);
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-primary text-white"
                      : "hover:bg-slate-900 hover:text-white"
                  }`}
                >
                  <Icon className={`size-5 shrink-0 ${isActive ? "text-white" : "text-slate-400"}`} />
                  {item.name}
                </Link>
              );
            })}
          </div>

          <div className="mt-auto space-y-1">
            <p className="px-3 text-xs font-bold tracking-[0.15em] text-slate-500 uppercase mb-2">System</p>
            <Link
              href={ROUTES.ADMIN_SETTINGS}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                pathname.startsWith(ROUTES.ADMIN_SETTINGS) ? "bg-primary text-white" : "text-slate-300 hover:bg-slate-900 hover:text-white"
              }`}
            >
              <Settings className={`size-5 shrink-0 ${pathname.startsWith(ROUTES.ADMIN_SETTINGS) ? "text-white" : "text-slate-400"}`} />
              Settings
            </Link>
            <Link
              href={ROUTES.HOME}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-900 hover:text-red-400"
            >
              <LogOut className="size-5 shrink-0 text-slate-400" />
              Exit to Store
            </Link>
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col pl-64">
        {/* Top Header */}
        <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-slate-200 bg-background/80 px-4 backdrop-blur shadow-sm sm:gap-x-6 sm:px-6 lg:px-8">
          <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
            <form className="relative flex flex-1" action="#" method="GET">
              <label htmlFor="search-field" className="sr-only">
                Search
              </label>
              <input
                id="search-field"
                className="block h-full w-full border-0 py-0 pl-8 pr-0 bg-transparent text-foreground placeholder:text-muted-foreground focus:ring-0 sm:text-sm"
                placeholder="Search orders, products, or customers..."
                type="search"
                name="search"
              />
            </form>
            <div className="flex items-center gap-x-4 lg:gap-x-6">
              {/* Profile dropdown stub */}
              <div className="size-8 rounded-full bg-slate-200 border border-slate-300 grid place-items-center text-xs font-bold text-slate-600">
                AD
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1">
          {children}
        </main>
      </div>
    </div>
  );
}
