import Topbar from "@/components/Topbar";
import { adminCategories } from "@/lib/mock";
import { Plus, Edit, Trash2 } from "lucide-react";

export default function CategoriesPage() {
  return (
    <>
      <Topbar title="Categories" />
      <div className="p-6">
        <div className="flex justify-end mb-5">
          <button className="btn-primary"><Plus className="w-4 h-4 mr-1" /> Add Category</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {adminCategories.map((c) => (
            <div key={c.id} className="card p-6">
              <h3 className="font-semibold">{c.name}</h3>
              <div className="text-xs text-neutral-500 mt-1">/{c.slug}</div>
              <div className="mt-4 space-y-1 text-sm">
                <div className="flex justify-between"><span className="text-neutral-500">Products</span><span className="font-medium">{c.products.toLocaleString()}</span></div>
                <div className="flex justify-between"><span className="text-neutral-500">Sub-categories</span><span className="font-medium">{c.subCount}</span></div>
              </div>
              <div className="flex gap-2 mt-4 pt-4 border-t border-neutral-100">
                <button className="btn-outline flex-1 !py-1.5 !text-xs"><Edit className="w-3 h-3 mr-1" /> Edit</button>
                <button className="btn-outline !py-1.5 !px-2.5 text-red-500"><Trash2 className="w-3.5 h-3.5" /></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
