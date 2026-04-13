import Link from "next/link";
import Topbar from "@/components/Topbar";
import StatusPill from "@/components/StatusPill";
import { adminProducts } from "@/lib/mock";
import { Plus, Edit, Trash2 } from "lucide-react";

export default function ProductsPage() {
  return (
    <>
      <Topbar title="Products" />
      <div className="p-6">
        <div className="flex items-center justify-between mb-5">
          <div className="flex gap-2">
            <input placeholder="Search products..." className="input w-64" />
            <select className="input w-40"><option>All Categories</option><option>Sofas</option><option>Chairs</option></select>
            <select className="input w-40"><option>All Status</option><option>Published</option><option>Draft</option></select>
          </div>
          <Link href="/products/new" className="btn-primary"><Plus className="w-4 h-4 mr-1" /> Add Product</Link>
        </div>

        <div className="card overflow-hidden">
          <table className="w-full">
            <thead className="bg-neutral-50">
              <tr>
                <th className="table-th">Product</th>
                <th className="table-th">Brand</th>
                <th className="table-th">Category</th>
                <th className="table-th">Price</th>
                <th className="table-th">Status</th>
                <th className="table-th">Actions</th>
              </tr>
            </thead>
            <tbody>
              {adminProducts.map((p) => (
                <tr key={p.id}>
                  <td className="table-td">
                    <div className="flex items-center gap-3">
                      <img src={p.image} className="w-10 h-10 rounded object-cover" />
                      <span className="font-medium">{p.name}</span>
                    </div>
                  </td>
                  <td className="table-td">{p.brand}</td>
                  <td className="table-td">{p.category}</td>
                  <td className="table-td">{p.price === 0 ? "Free" : `$${p.price.toLocaleString()}`}</td>
                  <td className="table-td"><StatusPill s={p.status} /></td>
                  <td className="table-td">
                    <div className="flex gap-2">
                      <Link href={`/products/${p.id}`} className="p-1.5 hover:bg-neutral-100 rounded"><Edit className="w-4 h-4" /></Link>
                      <button className="p-1.5 hover:bg-red-50 text-red-500 rounded"><Trash2 className="w-4 h-4" /></button>
                    </div>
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
