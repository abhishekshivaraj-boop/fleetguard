"use client";
import DriverPage, { Table, daysUntil } from "@/components/DriverPage";

export default function Page() {
  return (
    <DriverPage title="Compliance">
      {(d) => {
        const a = [];
        const l = d.licenseDaysLeft;
        if (l !== null && l <= 30) a.push(l < 0 ? "Your license has expired" : `License expires in ${l} days`);
        if (d.hos.drivingRemaining < 2) a.push(`Only ${d.hos.drivingRemaining}h of driving left today`);
        if (d.hos.cycleRemaining < 10) a.push(`Only ${d.hos.cycleRemaining}h left in your 70h cycle`);
        const open = d.violations.filter((v) => !v.resolved).length;
        if (open) a.push(`${open} open violation(s)`);
        const ins = daysUntil(d.truck?.insuranceExpiry);
        if (ins !== null && ins <= 30) a.push(`Truck insurance expires in ${ins} days`);
        return (
          <div className="space-y-6">
            <div className="bg-white p-5 rounded shadow">
              <p className="font-semibold mb-2">Alerts</p>
              {a.length === 0 ? <p className="text-green-700">All clear. No compliance issues.</p> : a.map((x) => <p key={x} className="text-red-600">• {x}</p>)}
              {d.notifications.map((n) => <p key={n.id}>• {n.title}</p>)}
            </div>
            <div><p className="font-semibold mb-2">Inspections</p>
              <Table rows={d.inspections} cols={[["date", "Date"], ["type", "Type"], ["result", "Result"], ["notes", "Notes"]]} /></div>
            <div><p className="font-semibold mb-2">Violations</p>
              <Table rows={d.violations} cols={[["date", "Date"], ["type", "Type"], ["severity", "Severity"], ["resolved", "Resolved"]]} /></div>
          </div>
        );
      }}
    </DriverPage>
  );
}
