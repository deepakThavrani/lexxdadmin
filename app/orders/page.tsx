import Topbar from "@/components/Topbar";
import StatusPill from "@/components/StatusPill";
import { adminOrders } from "@/lib/mock";
import { Eye } from "lucide-react";
import Link from "next/link";

export default function OrdersPage() {
  return (
    <>
      <Topbar title="Orders" />
      <div className="p-6">
        <div className="flex items-center gap-2 mb-5">
          <input placeholder="Search by order ID or customer..." className="input w-80" />
          <select className="input w-40"><option>All Status</option><option>Completed</option><option>Pending</option><option>Refunded</option></select>
          <input type="date" className="input w-48" />
        </div>

        <div className="card overflow-hidden">
          <table className="w-full">
            <thead className="bg-neutral-50">
              <tr>
                <th className="table-th">Order ID</th>
                <th className="table-th">Customer</th>
                <th className="table-th">Date</th>
                <th className="table-th">Items</th>
                <th className="table-th">Total</th>
                <th className="table-th">Payment</th>
                <th className="table-th">Status</th>
                <th className="table-th"></th>
              </tr>
            </thead>
            <tbody>
              {adminOrders.map((o) => (
                <tr key={o.id}>
                  <td className="table-td font-medium">{o.id}</td>
                  <td className="table-td">
                    <div>{o.customer}</div>
                    <div className="text-xs text-neutral-500">{o.email}</div>
                  </td>
                  <td className="table-td">{o.date}</td>
                  <td className="table-td">{o.items}</td>
                  <td className="table-td font-semibold">${o.total.toLocaleString()}</td>
                  <td className="table-td text-xs">{o.payment}</td>
                  <td className="table-td"><StatusPill s={o.status} /></td>
                  <td className="table-td">
                    <Link href={`/orders/${o.id}`} className="p-1.5 hover:bg-neutral-100 rounded inline-block"><Eye className="w-4 h-4" /></Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
