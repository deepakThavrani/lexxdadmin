import Topbar from "@/components/Topbar";
import StatusPill from "@/components/StatusPill";
import Link from "next/link";
import { adminOrders } from "@/lib/mock";
import { notFound } from "next/navigation";

export default function OrderDetailPage({ params }: { params: { id: string } }) {
  const o = adminOrders.find((x) => x.id === params.id);
  if (!o) return notFound();

  return (
    <>
      <Topbar title={`Order ${o.id}`} />
      <div className="p-6">
        <Link href="/orders" className="text-xs text-neutral-500 hover:text-black">← Back to orders</Link>

        <div className="grid lg:grid-cols-[1fr_340px] gap-6 mt-4">
          <div className="space-y-6">
            <div className="card p-6">
              <div className="flex justify-between items-start">
                <div>
                  <div className="text-xs text-neutral-500">Order ID</div>
                  <div className="text-lg font-semibold">{o.id}</div>
                </div>
                <StatusPill s={o.status} />
              </div>
              <div className="grid grid-cols-3 gap-4 mt-6 text-sm">
                <div><div className="text-xs text-neutral-500">Date</div>{o.date}</div>
                <div><div className="text-xs text-neutral-500">Items</div>{o.items}</div>
                <div><div className="text-xs text-neutral-500">Payment</div>{o.payment}</div>
              </div>
            </div>

            <div className="card p-6">
              <h3 className="font-semibold mb-4">Items</h3>
              <div className="space-y-3">
                {[1, 2].slice(0, o.items).map((i) => (
                  <div key={i} className="flex gap-4">
                    <img src={`https://images.unsplash.com/photo-15${50 + i}041469-a586c61ea9bc?w=200`} className="w-16 h-16 rounded object-cover" />
                    <div className="flex-1">
                      <div className="font-medium text-sm">Premium 3D Model #{i}</div>
                      <div className="text-xs text-neutral-500">Qty: 1</div>
                    </div>
                    <div className="font-semibold text-sm">${(o.total / o.items).toLocaleString()}</div>
                  </div>
                ))}
              </div>
              <div className="border-t border-neutral-200 mt-5 pt-5 space-y-1.5 text-sm">
                <div className="flex justify-between"><span>Subtotal</span><span>${(o.total / 1.1).toFixed(0)}</span></div>
                <div className="flex justify-between"><span>Tax</span><span>${(o.total - o.total / 1.1).toFixed(0)}</span></div>
                <div className="flex justify-between font-semibold text-base pt-2"><span>Total</span><span>${o.total.toLocaleString()}</span></div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="card p-6">
              <h3 className="font-semibold mb-4">Customer</h3>
              <div className="text-sm">
                <div className="font-medium">{o.customer}</div>
                <div className="text-neutral-500">{o.email}</div>
              </div>
            </div>
            <div className="card p-6 space-y-2">
              <button className="btn-primary w-full">Mark as Completed</button>
              <button className="btn-outline w-full">Send Receipt</button>
              <button className="btn-danger w-full">Refund</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
