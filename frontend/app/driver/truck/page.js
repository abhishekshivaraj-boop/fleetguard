"use client";
import DriverPage from "@/components/DriverPage";

export default function Page() {
  return (
    <DriverPage title="My Truck">
      {(d) => !d.truck ? <p className="text-slate-500">No truck assigned yet. Contact your admin.</p> : (
        <div className="bg-white p-6 rounded shadow grid grid-cols-2 gap-4">
          {[["Unit", d.truck.unitNumber], ["Make", d.truck.make], ["Model", d.truck.model], ["Year", d.truck.year], ["VIN", d.truck.vin], ["Plate", d.truck.plate], ["Status", d.truck.status], ["Next service", d.truck.nextServiceDate], ["Insurance expiry", d.truck.insuranceExpiry]].map(([l, v]) => (
            <div key={l}><p className="text-sm text-slate-500">{l}</p><p className="font-semibold">{v || "-"}</p></div>
          ))}
        </div>
      )}
    </DriverPage>
  );
}
