"use client";
import { useEffect, useState } from "react";
import { api } from "@/services/api";

export const daysUntil = (d) => (d ? Math.ceil((new Date(d) - Date.now()) / 864e5) : null);

export function Table({ rows, cols }) {
  return (
    <div className="bg-white rounded shadow overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="bg-slate-100 text-left"><tr>{cols.map(([, l]) => <th key={l} className="p-3">{l}</th>)}</tr></thead>
        <tbody>
          {rows.map((r) => <tr key={r.id} className="border-t">{cols.map(([k, , f]) => <td key={k} className="p-3">{f ? f(r[k]) : String(r[k] ?? "-")}</td>)}</tr>)}
          {rows.length === 0 && <tr><td className="p-6 text-center text-slate-500" colSpan={cols.length}>No records yet</td></tr>}
        </tbody>
      </table>
    </div>
  );
}

export default function DriverPage({ title, children }) {
  const [d, setD] = useState(null);
  const [err, setErr] = useState("");
  useEffect(() => { api("/driver/me").then(setD).catch((e) => setErr(e.message)); }, []);
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">{title}</h2>
      {err ? <p className="text-red-600">{err}</p> : !d ? <p>Loading...</p> : children(d)}
    </div>
  );
}
