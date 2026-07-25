import { Search, Filter, MoreVertical, Eye } from "lucide-react";
import Link from "next/link";

const mockOrders = [
  { id: "ORD-001", customer: "Alex P.", email: "alex@example.com", product: "Wireless Earbuds Pro", date: "2023-10-24", status: "Processing", amount: "$79.99" },
  { id: "ORD-002", customer: "Jamie L.", email: "jamie@example.com", product: "Smart Watch Series 5", date: "2023-10-24", status: "Shipped", amount: "$129.99" },
  { id: "ORD-003", customer: "Taylor M.", email: "taylor@example.com", product: "Portable Speaker", date: "2023-10-23", status: "Delivered", amount: "$89.99" },
  { id: "ORD-004", customer: "Sam D.", email: "sam.d@example.com", product: "Ultra HD Webcam", date: "2023-10-23", status: "Processing", amount: "$69.99" },
  { id: "ORD-005", customer: "Chris K.", email: "chrisk@example.com", product: "Tablet 10.1\"", date: "2023-10-22", status: "Shipped", amount: "$179.99" },
  { id: "ORD-006", customer: "Morgan F.", email: "morgan@example.com", product: "Wireless Controller", date: "2023-10-21", status: "Delivered", amount: "$59.99" },
  { id: "ORD-007", customer: "Jordan B.", email: "jordan@example.com", product: "Wireless Earbuds Pro", date: "2023-10-20", status: "Delivered", amount: "$79.99" },
];

export default function AdminOrdersPage() {
  return (
    <div className="p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-3xl font-extrabold tracking-tight">Orders</h1>
          <p className="mt-1 text-sm text-muted-foreground">Manage and track customer orders.</p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-card px-5 py-2.5 text-sm font-bold text-foreground shadow-sm transition hover:bg-secondary">
          Export CSV
        </button>
      </div>

      <div className="mt-8 rounded-2xl border border-slate-200 bg-card shadow-sm">
        {/* Toolbar */}
        <div className="flex items-center justify-between border-b border-slate-200 p-4 sm:px-6">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              placeholder="Search orders..."
              className="h-10 w-full rounded-xl border border-slate-200 bg-secondary/50 pl-10 pr-4 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <div className="flex items-center gap-3">
            <button className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 px-3 text-sm font-medium transition hover:bg-secondary">
              <Filter className="size-4" /> Filter
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-secondary/50 text-muted-foreground">
              <tr>
                <th className="px-6 py-3 font-semibold">Order ID</th>
                <th className="px-6 py-3 font-semibold">Customer</th>
                <th className="px-6 py-3 font-semibold">Date</th>
                <th className="px-6 py-3 font-semibold">Status</th>
                <th className="px-6 py-3 font-semibold">Total</th>
                <th className="px-6 py-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {mockOrders.map((order) => (
                <tr key={order.id} className="transition-colors hover:bg-slate-50/50">
                  <td className="whitespace-nowrap px-6 py-4 font-medium">{order.id}</td>
                  <td className="px-6 py-4">
                    <p className="font-semibold">{order.customer}</p>
                    <p className="text-xs text-muted-foreground">{order.email}</p>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-muted-foreground">{order.date}</td>
                  <td className="whitespace-nowrap px-6 py-4">
                    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      order.status === "Delivered" ? "bg-emerald-100 text-emerald-800" :
                      order.status === "Shipped" ? "bg-blue-100 text-blue-800" :
                      "bg-amber-100 text-amber-800"
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 font-medium">{order.amount}</td>
                  <td className="whitespace-nowrap px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <Link href={`#`} className="grid size-8 place-items-center rounded-lg text-muted-foreground transition hover:bg-secondary hover:text-primary" aria-label="View order">
                        <Eye className="size-4" />
                      </Link>
                      <button className="grid size-8 place-items-center rounded-lg text-muted-foreground transition hover:bg-secondary" aria-label="More actions">
                        <MoreVertical className="size-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination Stub */}
        <div className="flex items-center justify-between border-t border-slate-200 p-4 sm:px-6">
          <p className="text-sm text-muted-foreground">Showing 1 to {mockOrders.length} of {mockOrders.length} results</p>
          <div className="flex gap-2">
            <button className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium hover:bg-secondary disabled:opacity-50" disabled>Previous</button>
            <button className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium hover:bg-secondary disabled:opacity-50" disabled>Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
