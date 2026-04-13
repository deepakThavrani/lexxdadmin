import Link from "next/link";
import Topbar from "@/components/Topbar";
import { Upload } from "lucide-react";

export default function NewProductPage() {
  return (
    <>
      <Topbar title="Add Product" />
      <div className="p-6">
        <form className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="card p-6 space-y-4">
              <h3 className="font-semibold">Basic Info</h3>
              <div>
                <label className="label">Product Name</label>
                <input className="input" placeholder="e.g. Office Desk Xander" />
              </div>
              <div>
                <label className="label">Slug</label>
                <input className="input" placeholder="office-desk-xander" />
              </div>
              <div>
                <label className="label">Description</label>
                <textarea rows={6} className="input" placeholder="Product description..." />
              </div>
            </div>

            <div className="card p-6">
              <h3 className="font-semibold mb-4">Media</h3>
              <div className="border-2 border-dashed border-neutral-300 rounded-xl p-10 text-center">
                <Upload className="w-8 h-8 mx-auto text-neutral-400" />
                <p className="text-sm mt-3">Drag & drop images here</p>
                <p className="text-xs text-neutral-500 mt-1">PNG, JPG up to 10MB</p>
              </div>
            </div>

            <div className="card p-6">
              <h3 className="font-semibold mb-4">Digital File</h3>
              <div className="border-2 border-dashed border-neutral-300 rounded-xl p-10 text-center">
                <Upload className="w-8 h-8 mx-auto text-neutral-400" />
                <p className="text-sm mt-3">Upload product ZIP file</p>
                <p className="text-xs text-neutral-500 mt-1">The file customers will download</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="card p-6 space-y-4">
              <h3 className="font-semibold">Pricing</h3>
              <div>
                <label className="label">Price (USD)</label>
                <input type="number" className="input" placeholder="0.00" />
              </div>
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" /> Free download</label>
            </div>

            <div className="card p-6 space-y-4">
              <h3 className="font-semibold">Organization</h3>
              <div><label className="label">Category</label><select className="input"><option>Sofas</option><option>Chairs</option></select></div>
              <div><label className="label">Brand</label><select className="input"><option>Villevenete</option><option>Polflex</option></select></div>
              <div><label className="label">Status</label><select className="input"><option>Published</option><option>Draft</option></select></div>
            </div>

            <div className="flex gap-2">
              <button className="btn-primary flex-1">Save Product</button>
              <Link href="/products" className="btn-outline">Cancel</Link>
            </div>
          </div>
        </form>
      </div>
    </>
  );
}
