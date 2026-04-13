import { Search, Bell } from "lucide-react";

export default function Topbar({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-neutral-200">
      <h1 className="text-xl font-semibold">{title}</h1>
      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center bg-neutral-100 rounded-full px-4 py-2 w-72">
          <Search className="w-4 h-4 text-neutral-500" />
          <input placeholder="Search..." className="bg-transparent outline-none text-sm ml-3 flex-1" />
        </div>
        <button className="relative">
          <Bell className="w-5 h-5" />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full" />
        </button>
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-sm font-semibold">
          AD
        </div>
      </div>
    </div>
  );
}
