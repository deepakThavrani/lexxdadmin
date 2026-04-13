export default function StatusPill({ s }: { s: string }) {
  const map: Record<string, string> = {
    Completed: "bg-emerald-50 text-emerald-700",
    Pending: "bg-amber-50 text-amber-700",
    Refunded: "bg-red-50 text-red-700",
    Published: "bg-emerald-50 text-emerald-700",
    Draft: "bg-neutral-100 text-neutral-700",
    Free: "bg-blue-50 text-blue-700",
    Active: "bg-emerald-50 text-emerald-700",
    Suspended: "bg-red-50 text-red-700",
  };
  return <span className={`text-xs rounded-full px-2.5 py-0.5 ${map[s] || "bg-neutral-100"}`}>{s}</span>;
}
