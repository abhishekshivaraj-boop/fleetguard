"use client";
import { LayoutDashboard, Clock, Truck, ShieldAlert, User } from "lucide-react";
import Shell from "@/components/Shell";

const links = [
  { href: "/driver/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/driver/hos", label: "HOS Logs", icon: Clock },
  { href: "/driver/truck", label: "My Truck", icon: Truck },
  { href: "/driver/compliance", label: "Compliance", icon: ShieldAlert },
  { href: "/driver/profile", label: "Profile", icon: User },
];

export default function DriverLayout({ children }) {
  return <Shell role="driver" links={links}>{children}</Shell>;
}
