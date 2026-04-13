"use client";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  return (
    <div className="fixed inset-0 bg-neutral-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white border border-neutral-200 rounded-2xl p-8">
        <div className="flex flex-col items-center mb-8">
          <div className="flex gap-[3px] h-3 items-end">
            <span className="block w-4 h-[2px] bg-black" />
            <span className="block w-4 h-[2px] bg-black" />
            <span className="block w-4 h-[2px] bg-black" />
          </div>
          <span className="logo-wordmark mt-1 text-base">LEXXUS</span>
          <span className="text-[10px] text-neutral-500 tracking-widest mt-1">ADMIN</span>
        </div>
        <h1 className="text-xl font-semibold text-center">Sign in to Admin</h1>
        <form className="mt-6 space-y-4" onSubmit={(e) => { e.preventDefault(); router.push("/"); }}>
          <div>
            <label className="label">Email</label>
            <input type="email" defaultValue="admin@lexxus.com" className="input" />
          </div>
          <div>
            <label className="label">Password</label>
            <input type="password" defaultValue="••••••••" className="input" />
          </div>
          <button className="btn-primary w-full">Sign in</button>
        </form>
      </div>
    </div>
  );
}
