"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Package, ShoppingCart, Users, FolderTree, FileText, Settings, LogOut } from "lucide-react";

const nav = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/" },
  { icon: Package, label: "Products", href: "/products" },
  { icon: ShoppingCart, label: "Orders", href: "/orders" },
  { icon: Users, label: "Users", href: "/users" },
  { icon: FolderTree, label: "Categories", href: "/categories" },
  { icon: FileText, label: "Blog", href: "/blog" },
  { icon: Settings, label: "Settings", href: "/settings" },
];

export default function Sidebar() {
  const path = usePathname();
  return (
    <aside className="w-64 bg-black text-white min-h-screen p-5 flex-col hidden lg:flex">
      <div className="flex flex-col items-start leading-none mb-10">
        <div className="flex gap-[3px] h-3 items-end">
          <span className="block w-4 h-[2px] bg-white" />
          <span className="block w-4 h-[2px] bg-white" />
          <span className="block w-4 h-[2px] bg-white" />
        </div>
        <span className="logo-wordmark mt-1 text-base">LEXXUS</span>
        <span className="text-[10px] text-neutral-400 tracking-widest mt-1">ADMIN</span>
      </div>

      <nav className="space-y-1 flex-1">
        {nav.map((n) => {
          const active = n.href === "/" ? path === "/" : path.startsWith(n.href);
          return (
            <Link key={n.label} href={n.href}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition ${active ? "bg-white text-black" : "text-neutral-300 hover:bg-neutral-800"}`}>
              <n.icon className="w-4 h-4" /> {n.label}
            </Link>
          );
        })}
      </nav>

      <Link href="/login" className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm text-neutral-400 hover:bg-neutral-800">
        <LogOut className="w-4 h-4" /> Sign out
      </Link>
    </aside>
  );
}
