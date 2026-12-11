"use client";
import { useEffect, useState } from "react";
import { api } from "@/services/api";

const STATUSES = [["OFF", "Off Duty"], ["SB", "Sleeper"], ["D", "Driving"], ["ON", "On Duty"]];

function Card({ label, value, warn }) {
  return (
    <div className="bg-white p-5 rounded shadow">
      <p className="text-sm text-slate-500">{label}</p>
      <p className={`text-3xl font-bold ${warn ? "text-red-600" : ""}`}>{value}</p>
    </div>
  );
}

export default function DriverDashboard() {
  const [d, setD] = useState(null);
  const [err, setErr] = useState("");

  const load = () => api("/driver/me").then(setD).catch((e) => setErr(e.message));
  useEffect(() => { load(); }, []);

  const setStatus = async (status) => { await api("/driver/hos", { method: "POST", body: { status } }); load(); };

  if (err) return <p className="text-red-600">{err}</p>;
  if (!d) return <p>Loading...</p>;

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Welcome, {d.driver.name}</h2>

      <div className="grid grid-cols-4 gap-4">
        <Card label="Current status" value={d.hos.currentStatus} />
        <Card label="Driving left today" value={`${d.hos.drivingRemaining}h`} warn={d.hos.drivingRemaining < 2} />
        <Card label="Cycle left (70h/8d)" value={`${d.hos.cycleRemaining}h`} warn={d.hos.cycleRemaining < 10} />
        <Card label="License expires in" value={d.licenseDaysLeft === null ? "-" : `${d.licenseDaysLeft} days`} warn={d.licenseDaysLeft !== null && d.licenseDaysLeft <= 30} />
      </div>

      <div className="bg-white p-5 rounded shadow">
        <p className="font-semibold mb-3">Change duty status</p>
        <div className="flex gap-3">
          {STATUSES.map(([code, label]) => (
            <button key={code} onClick={() => setStatus(code)}
              className={`px-4 py-2 rounded border ${d.hos.currentStatus === code ? "bg-blue-600 text-white" : "bg-white"}`}>
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-5 rounded shadow">
          <p className="font-semibold mb-2">Assigned truck</p>
          {d.truck ? <p>{d.truck.unitNumber} · {d.truck.make} {d.truck.model} {d.truck.year}</p> : <p className="text-slate-500">None assigned</p>}
        </div>
        <div className="bg-white p-5 rounded shadow">
          <p className="font-semibold mb-2">Notifications</p>
          {d.notifications.length === 0 ? <p className="text-slate-500">No alerts</p> :
            d.notifications.map((n) => <p key={n.id}>• {n.title}</p>)}
        </div>
      </div>

      <div className="bg-white p-5 rounded shadow">
        <p className="font-semibold mb-2">Recent HOS logs</p>
        {d.hosLogs.slice(-8).reverse().map((l) => (
          <p key={l.id} className="text-sm">{l.status} · {new Date(l.start).toLocaleString()}</p>
        ))}
      </div>
    </div>
  );
}
