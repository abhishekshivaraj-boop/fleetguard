"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { api } from "@/services/api";

export default function Register() {
  const router = useRouter();
  const [f, setF] = useState({ name: "", email: "", password: "" });
  const [err, setErr] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      const r = await api("/auth/register", { method: "POST", body: f });
      localStorage.setItem("token", r.token);
      window.location.href = "/driver/dashboard";
    } catch (e) { setErr(e.message); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900">
      <form onSubmit={submit} className="bg-white p-8 rounded-lg shadow w-96 space-y-4 text-slate-900">
        <h1 className="text-2xl font-bold">Driver sign up</h1>
        {err && <p className="text-red-600 text-sm">{err}</p>}
        <input className="w-full border rounded px-3 py-2" placeholder="Full name" value={f.name} onChange={set("name")} />
        <input className="w-full border rounded px-3 py-2" placeholder="Email" value={f.email} onChange={set("email")} />
        <input className="w-full border rounded px-3 py-2" type="password" placeholder="Password (min 8 chars)" value={f.password} onChange={set("password")} />
        <button className="w-full bg-blue-600 text-white py-2 rounded">Create account</button>
        <p className="text-sm text-center">Have an account? <Link href="/login" className="text-blue-600">Login</Link></p>
      </form>
    </div>
  );
}
