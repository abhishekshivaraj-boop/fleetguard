import ResourcePage from "@/components/ResourcePage";

export default function Page() {
  return (
    <ResourcePage
      title="Violations" endpoint="/violations"
      columns={[{ key: "driverId", label: "Driver ID" }, { key: "type", label: "Type" }, { key: "severity", label: "Severity" }, { key: "date", label: "Date" }, { key: "resolved", label: "Resolved" }]}
      fields={[
        { name: "driverId", label: "Driver ID", required: true },
        { name: "truckId", label: "Truck ID" },
        { name: "type", label: "Type (HOS/License/Maintenance)", required: true },
        { name: "severity", label: "Severity (low/medium/high)" },
        { name: "description", label: "Description" },
        { name: "date", label: "Date", type: "date" },
      ]}
    />
  );
}
