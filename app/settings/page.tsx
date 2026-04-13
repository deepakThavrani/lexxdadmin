import Topbar from "@/components/Topbar";

export default function SettingsPage() {
  return (
    <>
      <Topbar title="Settings" />
      <div className="p-6 max-w-3xl space-y-6">
        <div className="card p-6 space-y-4">
          <h3 className="font-semibold">Store Settings</h3>
          <div><label className="label">Store Name</label><input className="input" defaultValue="Lexxus" /></div>
          <div><label className="label">Support Email</label><input className="input" defaultValue="support@lexxus.com" /></div>
          <div><label className="label">Default Currency</label><select className="input"><option>USD</option><option>EUR</option><option>INR</option><option>GBP</option></select></div>
        </div>

        <div className="card p-6 space-y-4">
          <h3 className="font-semibold">Payments</h3>
          <label className="flex items-center justify-between"><span className="text-sm">Stripe</span><input type="checkbox" defaultChecked /></label>
          <label className="flex items-center justify-between"><span className="text-sm">PayPal</span><input type="checkbox" defaultChecked /></label>
          <label className="flex items-center justify-between"><span className="text-sm">Razorpay (UPI)</span><input type="checkbox" /></label>
        </div>

        <div className="flex justify-end">
          <button className="btn-primary">Save Changes</button>
        </div>
      </div>
    </>
  );
}
