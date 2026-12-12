"use client";
import DriverPage, { Table } from "@/components/DriverPage";

const dt = (v) => (v ? new Date(v).toLocaleString() : "-");
const names = { OFF: "Off Duty", SB: "Sleeper", D: "Driving", ON: "On Duty" };

export default function Page() {
  return (
    <DriverPage title="HOS Logs">
      {(d) => (
        <div className="space-y-4">
          <p>Driving left today: <b>{d.hos.drivingRemaining}h</b> · Cycle left: <b>{d.hos.cycleRemaining}h</b></p>
          <Table rows={[...d.hosLogs].reverse()} cols={[["status", "Status", (v) => names[v] || v], ["start", "Start", dt], ["end", "End", dt], ["location", "Location"]]} />
        </div>
      )}
    </DriverPage>
  );
}
