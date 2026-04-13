import Topbar from "@/components/Topbar";
import StatusPill from "@/components/StatusPill";
import { adminUsers } from "@/lib/mock";
import { Eye, Ban } from "lucide-react";

export default function UsersPage() {
  return (
    <>
      <Topbar title="Users" />
      <div className="p-6">
        <div className="flex gap-2 mb-5">
          <input placeholder="Search users..." className="input w-80" />
          <select className="input w-40"><option>All Status</option><option>Active</option><option>Suspended</option></select>
        </div>

        <div className="card overflow-hidden">
          <table className="w-full">
            <thead className="bg-neutral-50">
              <tr>
                <th className="table-th">User</th>
                <th className="table-th">Joined</th>
                <th className="table-th">Orders</th>
                <th className="table-th">Spent</th>
                <th className="table-th">Status</th>
                <th className="table-th">Actions</th>
              </tr>
            </thead>
            <tbody>
              {adminUsers.map((u) => (
                <tr key={u.id}>
                  <td className="table-td">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-xs font-semibold">
                        {u.name.split(" ").map((n) => n[0]).join("")}
                      </div>
                      <div>
                        <div className="font-medium">{u.name}</div>
                        <div className="text-xs text-neutral-500">{u.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="table-td">{u.joined}</td>
                  <td className="table-td">{u.orders}</td>
                  <td className="table-td font-semibold">${u.spent.toLocaleString()}</td>
                  <td className="table-td"><StatusPill s={u.status} /></td>
                  <td className="table-td">
                    <div className="flex gap-2">
                      <button className="p-1.5 hover:bg-neutral-100 rounded"><Eye className="w-4 h-4" /></button>
                      <button className="p-1.5 hover:bg-red-50 text-red-500 rounded"><Ban className="w-4 h-4" /></button>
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
