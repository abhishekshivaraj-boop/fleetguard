"use client";
import DriverPage from "@/components/DriverPage";

export default function Page() {
  return (
    <DriverPage title="My Profile">
      {(d) => (
        <div className="bg-white p-6 rounded shadow grid grid-cols-2 gap-4">
          {[["Name", d.driver.name], ["Email", d.driver.email], ["Phone", d.driver.phone], ["License number", d.driver.licenseNumber], ["License state", d.driver.licenseState], ["License expiry", d.driver.licenseExpiry], ["Status", d.driver.status]].map(([l, v]) => (
            <div key={l}><p className="text-sm text-slate-500">{l}</p><p className="font-semibold">{v || "-"}</p></div>
          ))}
        </div>
      )}
    </DriverPage>
  );
}
