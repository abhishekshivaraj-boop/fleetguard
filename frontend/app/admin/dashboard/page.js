"use client";
import { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { api } from "@/services/api";

const cards = [
  ["totalTrucks", "Total Trucks"], ["totalDrivers", "Total Drivers"], ["activeDrivers", "Active Drivers"],
  ["openViolations", "Open Violations"], ["licensesExpiringSoon", "Licenses Expiring (30d)"], ["inspectionsThisMonth", "Inspections This Month"],
];

export default function Dashboard() {
  const [s, setS] = useState(null);
  useEffect(() => { api("/admin/stats").then(setS); }, []);
  if (!s) return <p>Loading...</p>;

  const data = cards.map(([k, label]) => ({ name: label, value: s[k] }));
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Fleet Overview</h2>
      <div className="grid grid-cols-3 gap-4 mb-8">
        {cards.map(([k, label]) => (
          <div key={k} className="bg-white p-5 rounded shadow">
            <p className="text-sm text-slate-500">{label}</p>
            <p className="text-3xl font-bold">{s[k]}</p>
          </div>
        ))}
      </div>
      <div className="bg-white p-5 rounded shadow h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis dataKey="name" tick={{ fontSize: 11 }} />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="value" fill="#2563eb" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
