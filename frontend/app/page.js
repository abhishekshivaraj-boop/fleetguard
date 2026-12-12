import Link from "next/link";
import { Clock, Truck, ShieldCheck, BarChart3, Users, FileCheck } from "lucide-react";

const features = [
  { icon: Clock, title: "HOS Tracking", text: "Live driving and on-duty hours against the 11h and 70h/8-day limits." },
  { icon: Truck, title: "Fleet Management", text: "Trucks, drivers, assignments, and service dates in one place." },
  { icon: ShieldCheck, title: "Compliance Alerts", text: "License expiry, insurance, and violation alerts before they become fines." },
  { icon: FileCheck, title: "Inspections", text: "Keep a clean record of DVIR, DOT, and annual inspections." },
  { icon: Users, title: "Roles & Access", text: "Separate admin and driver portals with secure login." },
  { icon: BarChart3, title: "Analytics", text: "Fleet-wide numbers and charts for managers and auditors." },
];

const steps = [
  ["1", "Admin sets up the fleet", "Add trucks and create driver accounts."],
  ["2", "Drivers log duty status", "Switch between Off Duty, Sleeper, Driving, and On Duty."],
  ["3", "Everyone stays compliant", "Remaining hours and alerts update automatically."],
];

export default function Home() {
  return (
    <div className="text-slate-900">
      <header className="flex justify-between items-center px-10 py-4 bg-slate-900 text-white">
        <h1 className="text-xl font-bold">ELD Hub</h1>
        <nav className="flex items-center gap-6 text-sm">
          <a href="#features">Features</a><a href="#hos">HOS Tracking</a><a href="#fleet">Fleet</a><a href="#contact">Contact</a>
          <Link href="/login" className="bg-blue-600 px-4 py-2 rounded">Login</Link>
        </nav>
      </header>

      <section className="bg-gradient-to-br from-slate-900 to-blue-700 text-white text-center py-28 px-6">
        <h2 className="text-5xl font-bold mb-4">Driver Compliance, Simplified</h2>
        <p className="text-lg max-w-2xl mx-auto mb-8">Monitor your fleet, manage drivers, track Hours of Service, and stay ahead of violations.</p>
        <Link href="/login" className="bg-orange-500 px-8 py-3 rounded font-semibold mr-3">Get Started</Link>
        <Link href="/register" className="border border-white px-8 py-3 rounded font-semibold">Driver Sign Up</Link>
      </section>

      <section id="features" className="max-w-6xl mx-auto py-20 px-6">
        <h3 className="text-3xl font-bold text-center mb-10">Everything in one platform</h3>
        <div className="grid grid-cols-3 gap-6">
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title} className="p-6 border rounded-lg bg-white">
              <Icon className="text-blue-600 mb-3" />
              <h4 className="font-semibold mb-1">{title}</h4>
              <p className="text-sm text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="hos" className="bg-slate-100 py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold mb-4">What is Hours of Service (HOS)?</h3>
          <p className="text-slate-700 mb-6">Federal rules limit how long a commercial driver can drive and work, to reduce fatigue. ELD Hub tracks each driver&apos;s duty status and shows the time they have left, so violations are caught early.</p>
          <div className="grid grid-cols-3 gap-4">
            {[["11 hours", "maximum driving time after 10 hours off duty"], ["70 hours", "maximum on-duty time in an 8-day cycle"], ["4 statuses", "Off Duty, Sleeper, Driving, On Duty"]].map(([n, t]) => (
              <div key={n} className="bg-white p-5 rounded shadow"><p className="text-2xl font-bold text-blue-600">{n}</p><p className="text-sm text-slate-600">{t}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section id="fleet" className="max-w-4xl mx-auto py-20 px-6">
        <h3 className="text-3xl font-bold mb-4">Fleet management, step by step</h3>
        <div className="space-y-4">
          {steps.map(([n, t, x]) => (
            <div key={n} className="flex gap-4 items-start">
              <span className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center shrink-0">{n}</span>
              <div><p className="font-semibold">{t}</p><p className="text-sm text-slate-600">{x}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="bg-slate-900 text-white py-16 px-6 text-center">
        <h3 className="text-3xl font-bold mb-2">Contact us</h3>
        <p className="text-slate-300">contact@eldhub.com · Bengaluru, India</p>
      </section>
      <footer className="bg-slate-950 bg-black text-slate-400 text-center py-6 text-sm">© 2026 ELD Hub. All rights reserved.</footer>
    </div>
  );
}
