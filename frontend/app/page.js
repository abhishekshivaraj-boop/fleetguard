import Link from "next/link";
import { Clock, Truck, ShieldCheck, BarChart3 } from "lucide-react";

const features = [
  { icon: Clock, title: "HOS Tracking", text: "Live driving and on-duty hours with 11h and 70h/8-day limits." },
  { icon: Truck, title: "Fleet Management", text: "Trucks, drivers, assignments, and service dates in one place." },
  { icon: ShieldCheck, title: "Compliance", text: "Catch license expiry, inspection gaps, and violations early." },
  { icon: BarChart3, title: "Reports", text: "Fleet-wide analytics for managers and auditors." },
];

export default function Home() {
  return (
    <div>
      <header className="flex justify-between items-center px-10 py-4 bg-slate-900 text-white">
        <h1 className="text-xl font-bold">ELD Hub</h1>
        <Link href="/login" className="bg-blue-600 px-4 py-2 rounded">Login</Link>
      </header>

      <section className="bg-gradient-to-br from-slate-900 to-blue-700 text-white text-center py-28 px-6">
        <h2 className="text-5xl font-bold mb-4">Driver Compliance, Simplified</h2>
        <p className="text-lg max-w-2xl mx-auto mb-8">Monitor your fleet, manage drivers, track Hours of Service, and stay ahead of violations.</p>
        <Link href="/login" className="bg-orange-500 px-8 py-3 rounded font-semibold">Get Started</Link>
      </section>

      <section className="max-w-6xl mx-auto py-20 px-6 grid grid-cols-4 gap-6">
        {features.map(({ icon: Icon, title, text }) => (
          <div key={title} className="p-6 border rounded-lg">
            <Icon className="text-blue-600 mb-3" />
            <h3 className="font-semibold mb-1">{title}</h3>
            <p className="text-sm text-slate-600">{text}</p>
          </div>
        ))}
      </section>

      <footer className="bg-slate-900 text-slate-400 text-center py-8">
        © 2026 ELD Hub · contact@eldhub.com
      </footer>
    </div>
  );
}
