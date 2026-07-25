import { Search, Filter, MoreVertical, Mail } from "lucide-react";
import Link from "next/link";

const mockCustomers = [
  { id: "CUST-001", name: "Alex P.", email: "alex@example.com", orders: 4, spent: "$359.96", status: "Active" },
  { id: "CUST-002", name: "Jamie L.", email: "jamie@example.com", orders: 2, spent: "$189.98", status: "Active" },
  { id: "CUST-003", name: "Taylor M.", email: "taylor@example.com", orders: 1, spent: "$89.99", status: "Active" },
  { id: "CUST-004", name: "Sam D.", email: "sam.d@example.com", orders: 5, spent: "$649.95", status: "Inactive" },
  { id: "CUST-005", name: "Chris K.", email: "chrisk@example.com", orders: 3, spent: "$299.97", status: "Active" },
  { id: "CUST-006", name: "Morgan F.", email: "morgan@example.com", orders: 1, spent: "$59.99", status: "Active" },
];

export default function AdminCustomersPage() {
  return (
    <div className="p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-3xl font-extrabold tracking-tight">Customers</h1>
          <p className="mt-1 text-sm text-muted-foreground">Manage your customer database and view purchase history.</p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-sm transition hover:bg-primary-hover">
          Add Customer
        </button>
      </div>

      <div className="mt-8 rounded-2xl border border-slate-200 bg-card shadow-sm">
        {/* Toolbar */}
        <div className="flex items-center justify-between border-b border-slate-200 p-4 sm:px-6">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              placeholder="Search customers..."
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
                <th className="px-6 py-3 font-semibold">Customer</th>
                <th className="px-6 py-3 font-semibold">Contact</th>
                <th className="px-6 py-3 font-semibold">Total Orders</th>
                <th className="px-6 py-3 font-semibold">Total Spent</th>
                <th className="px-6 py-3 font-semibold">Status</th>
                <th className="px-6 py-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {mockCustomers.map((customer) => (
                <tr key={customer.id} className="transition-colors hover:bg-slate-50/50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="grid size-10 place-items-center rounded-full bg-primary/10 text-primary font-bold">
                        {customer.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold">{customer.name}</p>
                        <p className="text-xs text-muted-foreground">{customer.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-muted-foreground">{customer.email}</td>
                  <td className="whitespace-nowrap px-6 py-4">{customer.orders}</td>
                  <td className="whitespace-nowrap px-6 py-4 font-medium">{customer.spent}</td>
                  <td className="whitespace-nowrap px-6 py-4">
                    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      customer.status === "Active" ? "bg-emerald-100 text-emerald-800" :
                      "bg-slate-100 text-slate-800"
                    }`}>
                      {customer.status}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <Link href={`#`} className="grid size-8 place-items-center rounded-lg text-muted-foreground transition hover:bg-secondary hover:text-primary" aria-label="Email customer">
                        <Mail className="size-4" />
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
          <p className="text-sm text-muted-foreground">Showing 1 to {mockCustomers.length} of {mockCustomers.length} results</p>
          <div className="flex gap-2">
            <button className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium hover:bg-secondary disabled:opacity-50" disabled>Previous</button>
            <button className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium hover:bg-secondary disabled:opacity-50" disabled>Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
