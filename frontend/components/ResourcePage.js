"use client";
import { useEffect, useState } from "react";
import { api } from "@/services/api";

export default function ResourcePage({ title, endpoint, columns, fields }) {
  const [rows, setRows] = useState([]);
  const [form, setForm] = useState({});
  const [editing, setEditing] = useState(null);
  const [open, setOpen] = useState(false);
  const [err, setErr] = useState("");

  const load = () => api(endpoint).then(setRows).catch((e) => setErr(e.message));
  useEffect(() => { load(); }, []);

  const close = () => { setOpen(false); setEditing(null); setForm({}); };
  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      if (editing) await api(`${endpoint}/${editing}`, { method: "PUT", body: form });
      else await api(endpoint, { method: "POST", body: form });
      close();
      load();
    } catch (e) { setErr(e.message); }
  };
  const edit = (r) => { setForm(r); setEditing(r.id); setOpen(true); window.scrollTo(0, 0); };
  const remove = async (id) => {
    if (!confirm("Delete this record?")) return;
    await api(`${endpoint}/${id}`, { method: "DELETE" });
    load();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">{title}</h2>
        <button onClick={() => (open ? close() : setOpen(true))} className="bg-blue-600 text-white px-4 py-2 rounded">
          {open ? "Close" : "+ Add"}
        </button>
      </div>
      {err && <p className="text-red-600 mb-3">{err}</p>}

      {open && (
        <form onSubmit={submit} className="bg-white p-4 rounded shadow mb-6 grid grid-cols-2 gap-4">
          <p className="col-span-2 font-semibold">{editing ? "Edit record" : "New record"}</p>
          {fields.map((f) => (
            <label key={f.name} className="text-sm">
              {f.label}
              <input
                type={f.type || "text"}
                required={f.required && !editing}
                value={form[f.name] ?? ""}
                onChange={(e) => setForm({ ...form, [f.name]: f.type === "number" ? Number(e.target.value) : e.target.value })}
                className="w-full border rounded px-3 py-2 mt-1"
              />
            </label>
          ))}
          <button className="col-span-2 bg-green-600 text-white py-2 rounded">{editing ? "Update" : "Save"}</button>
        </form>
      )}

      <div className="bg-white rounded shadow overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-100 text-left">
            <tr>{columns.map((c) => <th key={c.key} className="p-3">{c.label}</th>)}<th className="p-3"></th></tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-t">
                {columns.map((c) => <td key={c.key} className="p-3">{String(r[c.key] ?? "-")}</td>)}
                <td className="p-3 text-right whitespace-nowrap">
                  <button onClick={() => edit(r)} className="text-blue-600 mr-4">Edit</button>
                  <button onClick={() => remove(r.id)} className="text-red-600">Delete</button>
                </td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td className="p-6 text-center text-slate-500" colSpan={columns.length + 1}>No records yet</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
