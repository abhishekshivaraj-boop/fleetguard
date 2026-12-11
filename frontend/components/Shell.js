"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { LogOut } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function Shell({ role, links, children }) {
  const { user, loading, logout } = useAuth();
  const router = useRouter();
  const path = usePathname();

  useEffect(() => {
    if (!loading && (!user || user.role !== role)) router.replace("/login");
  }, [user, loading, role, router]);

  if (loading || !user || user.role !== role) return <div className="p-10">Loading...</div>;

  return (
    <div className="flex min-h-screen">
      <aside className="w-60 bg-slate-900 text-slate-200 p-4 flex flex-col">
        <h1 className="text-xl font-bold text-white mb-1">ELD Hub</h1>
        <p className="text-xs text-slate-400 mb-6">{user.name} · {user.role}</p>
        <nav className="space-y-1 flex-1">
          {links.map((l) => {
            const Icon = l.icon;
            return (
              <Link key={l.href} href={l.href}
                className={`flex items-center gap-2 px-3 py-2 rounded ${path === l.href ? "bg-blue-600 text-white" : "hover:bg-slate-800"}`}>
                <Icon size={18} /> {l.label}
              </Link>
            );
          })}
        </nav>
        <button onClick={() => { logout(); router.replace("/login"); }}
          className="flex items-center gap-2 px-3 py-2 rounded hover:bg-slate-800">
          <LogOut size={18} /> Logout
        </button>
      </aside>
      <main className="flex-1 bg-slate-50 p-8 overflow-x-auto">{children}</main>
    </div>
  );
}
