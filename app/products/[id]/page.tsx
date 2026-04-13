import Topbar from "@/components/Topbar";
import Link from "next/link";
import { adminProducts } from "@/lib/mock";
import { notFound } from "next/navigation";

export default function EditProductPage({ params }: { params: { id: string } }) {
  const p = adminProducts.find((x) => x.id === params.id);
  if (!p) return notFound();

  return (
    <>
      <Topbar title={`Edit: ${p.name}`} />
      <div className="p-6">
        <form className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="card p-6 space-y-4">
              <h3 className="font-semibold">Basic Info</h3>
              <div><label className="label">Product Name</label><input className="input" defaultValue={p.name} /></div>
              <div><label className="label">Description</label><textarea rows={6} className="input" defaultValue="Premium digital product..." /></div>
            </div>
            <div className="card p-6">
              <h3 className="font-semibold mb-4">Current Image</h3>
              <img src={p.image} className="w-48 h-48 rounded-lg object-cover" />
            </div>
          </div>

          <div className="space-y-6">
            <div className="card p-6 space-y-4">
              <h3 className="font-semibold">Pricing</h3>
              <div><label className="label">Price (USD)</label><input type="number" className="input" defaultValue={p.price} /></div>
            </div>
            <div className="card p-6 space-y-4">
              <h3 className="font-semibold">Organization</h3>
              <div><label className="label">Category</label><input className="input" defaultValue={p.category} /></div>
              <div><label className="label">Brand</label><input className="input" defaultValue={p.brand} /></div>
              <div><label className="label">Status</label><select className="input" defaultValue={p.status}><option>Published</option><option>Draft</option><option>Free</option></select></div>
            </div>
            <div className="flex gap-2">
              <button className="btn-primary flex-1">Save</button>
              <Link href="/products" className="btn-outline">Cancel</Link>
            </div>
          </div>
        </form>
      </div>
    </>
  );
}
