import Topbar from "@/components/Topbar";
import StatusPill from "@/components/StatusPill";
import { adminBlog } from "@/lib/mock";
import { Plus, Edit, Trash2 } from "lucide-react";

export default function BlogPage() {
  return (
    <>
      <Topbar title="Blog Posts" />
      <div className="p-6">
        <div className="flex justify-between mb-5">
          <input placeholder="Search posts..." className="input w-80" />
          <button className="btn-primary"><Plus className="w-4 h-4 mr-1" /> New Post</button>
        </div>
        <div className="card overflow-hidden">
          <table className="w-full">
            <thead className="bg-neutral-50">
              <tr>
                <th className="table-th">Title</th>
                <th className="table-th">Author</th>
                <th className="table-th">Date</th>
                <th className="table-th">Status</th>
                <th className="table-th">Actions</th>
              </tr>
            </thead>
            <tbody>
              {adminBlog.map((p) => (
                <tr key={p.id}>
                  <td className="table-td font-medium max-w-md">{p.title}</td>
                  <td className="table-td">{p.author}</td>
                  <td className="table-td">{p.date}</td>
                  <td className="table-td"><StatusPill s={p.status} /></td>
                  <td className="table-td">
                    <div className="flex gap-2">
                      <button className="p-1.5 hover:bg-neutral-100 rounded"><Edit className="w-4 h-4" /></button>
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
