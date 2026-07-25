import { ArrowUpRight, DollarSign, Package, ShoppingBag, Users } from "lucide-react";

const stats = [
  { name: "Total Revenue", value: "$45,231.89", change: "+20.1%", icon: DollarSign },
  { name: "Orders", value: "+2350", change: "+180.1%", icon: ShoppingBag },
  { name: "Active Users", value: "+12,234", change: "+19%", icon: Users },
  { name: "Products in Stock", value: "432", change: "+8%", icon: Package },
];

const recentOrders = [
  { id: "ORD-001", customer: "Alex P.", product: "Wireless Earbuds Pro", date: "Today, 12:45 PM", status: "Processing", amount: "$79.99" },
  { id: "ORD-002", customer: "Jamie L.", product: "Smart Watch Series 5", date: "Today, 10:20 AM", status: "Shipped", amount: "$129.99" },
  { id: "ORD-003", customer: "Taylor M.", product: "Portable Speaker", date: "Yesterday", status: "Delivered", amount: "$89.99" },
  { id: "ORD-004", customer: "Sam D.", product: "Ultra HD Webcam", date: "Yesterday", status: "Processing", amount: "$69.99" },
  { id: "ORD-005", customer: "Chris K.", product: "Tablet 10.1\"", date: "Aug 22", status: "Shipped", amount: "$179.99" },
];

export default function AdminDashboard() {
  return (
    <div className="p-8">
      <div>
        <h1 className="font-heading text-3xl font-extrabold tracking-tight">Dashboard Overview</h1>
        <p className="mt-1 text-sm text-muted-foreground">Monitor your store&apos;s performance and recent activity.</p>
      </div>

      {/* Stats Grid */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="rounded-2xl border border-slate-200 bg-card p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-muted-foreground">{stat.name}</p>
                <Icon className="size-4 text-muted-foreground" />
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <p className="text-2xl font-bold">{stat.value}</p>
                <span className="flex items-center text-xs font-medium text-emerald-600">
                  <ArrowUpRight className="size-3 mr-0.5" />
                  {stat.change}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_400px]">
        {/* Recent Orders */}
        <div className="rounded-2xl border border-slate-200 bg-card shadow-sm">
          <div className="border-b border-slate-200 p-6">
            <h2 className="font-heading text-lg font-bold">Recent Orders</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-secondary/50 text-muted-foreground">
                <tr>
                  <th className="px-6 py-3 font-semibold">Order ID</th>
                  <th className="px-6 py-3 font-semibold">Customer</th>
                  <th className="px-6 py-3 font-semibold">Product</th>
                  <th className="px-6 py-3 font-semibold">Status</th>
                  <th className="px-6 py-3 font-semibold text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="transition-colors hover:bg-slate-50/50">
                    <td className="whitespace-nowrap px-6 py-4 font-medium">{order.id}</td>
                    <td className="whitespace-nowrap px-6 py-4">{order.customer}</td>
                    <td className="whitespace-nowrap px-6 py-4">{order.product}</td>
                    <td className="whitespace-nowrap px-6 py-4">
                      <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        order.status === "Delivered" ? "bg-emerald-100 text-emerald-800" :
                        order.status === "Shipped" ? "bg-blue-100 text-blue-800" :
                        "bg-amber-100 text-amber-800"
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-right font-medium">{order.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions / Activity */}
        <div className="rounded-2xl border border-slate-200 bg-card p-6 shadow-sm">
          <h2 className="font-heading text-lg font-bold">Quick Actions</h2>
          <div className="mt-4 flex flex-col gap-3">
            <button className="flex w-full items-center justify-between rounded-xl bg-secondary px-4 py-3 text-sm font-medium transition hover:bg-slate-200">
              Add New Product
              <ArrowUpRight className="size-4" />
            </button>
            <button className="flex w-full items-center justify-between rounded-xl bg-secondary px-4 py-3 text-sm font-medium transition hover:bg-slate-200">
              Review Pending Orders
              <ArrowUpRight className="size-4" />
            </button>
            <button className="flex w-full items-center justify-between rounded-xl bg-secondary px-4 py-3 text-sm font-medium transition hover:bg-slate-200">
              Manage Promotions
              <ArrowUpRight className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
