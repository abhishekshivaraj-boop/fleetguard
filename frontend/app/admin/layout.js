"use client";
import { LayoutDashboard, Users, Truck, Clock, ClipboardCheck, AlertTriangle } from "lucide-react";
import Shell from "@/components/Shell";

const links = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/drivers", label: "Drivers", icon: Users },
  { href: "/admin/trucks", label: "Trucks", icon: Truck },
  { href: "/admin/hos", label: "HOS Logs", icon: Clock },
  { href: "/admin/inspections", label: "Inspections", icon: ClipboardCheck },
  { href: "/admin/violations", label: "Violations", icon: AlertTriangle },
];

export default function AdminLayout({ children }) {
  return <Shell role="admin" links={links}>{children}</Shell>;
}
