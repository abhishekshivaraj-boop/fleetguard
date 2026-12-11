"use client";
import { LayoutDashboard } from "lucide-react";
import Shell from "@/components/Shell";

export default function DriverLayout({ children }) {
  return <Shell role="driver" links={[{ href: "/driver/dashboard", label: "My Dashboard", icon: LayoutDashboard }]}>{children}</Shell>;
}
