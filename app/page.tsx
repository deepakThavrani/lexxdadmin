import Topbar from "@/components/Topbar";
import { dashboardStats, adminOrders } from "@/lib/mock";
import { DollarSign, ShoppingBag, Users, Package, ArrowUpRight } from "lucide-react";

export default function DashboardPage() {
  const s = dashboardStats;
  const max = Math.max(...s.revenueChart);

  const stats = [
    { icon: DollarSign, label: "Total Revenue", value: `$${s.revenue.toLocaleString()}`, change: "+12.4%" },
    { icon: ShoppingBag, label: "Orders", value: s.orders.toLocaleString(), change: "+8.2%" },
    { icon: Users, label: "Customers", value: s.customers.toLocaleString(), change: "+5.6%" },
    { icon: Package, label: "Products", value: s.products.toLocaleString(), change: "+2.1%" },
  ];

  return (
    <>
      <Topbar title="Dashboard" />
      <div className="p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((s) => (
            <div key={s.label} className="card p-5">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-lg bg-neutral-100 flex items-center justify-center">
                  <s.icon className="w-5 h-5" />
                </div>
                <span className="text-xs text-emerald-600 flex items-center gap-0.5"><ArrowUpRight className="w-3 h-3" />{s.change}</span>
              </div>
              <div className="text-2xl font-semibold mt-4">{s.value}</div>
              <div className="text-xs text-neutral-500 mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="card p-6 lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-semibold">Revenue Overview</h3>
                <p className="text-xs text-neutral-500">Last 12 months</p>
              </div>
              <select className="text-xs border border-neutral-300 rounded-lg px-3 py-1.5">
                <option>2026</option><option>2025</option>
              </select>
            </div>
            <div className="flex items-end gap-2 h-48">
              {s.revenueChart.map((v, i) => (
                <div key={i} className="flex-1 bg-gradient-to-t from-black to-neutral-700 rounded-t" style={{ height: `${(v / max) * 100}%` }} />
              ))}
            </div>
            <div className="flex justify-between text-[10px] text-neutral-500 mt-2">
              {["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"].map((m) => <span key={m}>{m}</span>)}
            </div>
          </div>

          <div className="card p-6">
            <h3 className="font-semibold mb-4">Top Categories</h3>
            <div className="space-y-4">
              {[
                { name: "Sofas", pct: 42 }, { name: "Chairs", pct: 28 },
                { name: "Desks", pct: 18 }, { name: "Decor", pct: 12 },
              ].map((c) => (
                <div key={c.name}>
                  <div className="flex justify-between text-xs mb-1.5"><span>{c.name}</span><span className="text-neutral-500">{c.pct}%</span></div>
                  <div className="h-1.5 bg-neutral-100 rounded-full overflow-hidden">
                    <div className="h-full bg-black" style={{ width: `${c.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200">
            <h3 className="font-semibold">Recent Orders</h3>
            <a href="/orders" className="text-xs text-neutral-500 hover:text-black">View all →</a>
          </div>
          <table className="w-full">
            <thead className="bg-neutral-50">
              <tr>
                <th className="table-th">Order</th>
                <th className="table-th">Customer</th>
                <th className="table-th">Date</th>
                <th className="table-th">Total</th>
                <th className="table-th">Status</th>
              </tr>
            </thead>
            <tbody>
              {adminOrders.slice(0, 5).map((o) => (
                <tr key={o.id}>
                  <td className="table-td font-medium">{o.id}</td>
                  <td className="table-td">{o.customer}</td>
                  <td className="table-td">{o.date}</td>
                  <td className="table-td">${o.total.toLocaleString()}</td>
                  <td className="table-td"><StatusPill s={o.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

function StatusPill({ s }: { s: string }) {
  const map: Record<string, string> = {
    Completed: "bg-emerald-50 text-emerald-700",
    Pending: "bg-amber-50 text-amber-700",
    Refunded: "bg-red-50 text-red-700",
    Published: "bg-emerald-50 text-emerald-700",
    Draft: "bg-neutral-100 text-neutral-700",
    Free: "bg-blue-50 text-blue-700",
    Active: "bg-emerald-50 text-emerald-700",
    Suspended: "bg-red-50 text-red-700",
  };
  return <span className={`text-xs rounded-full px-2.5 py-0.5 ${map[s] || "bg-neutral-100"}`}>{s}</span>;
}
