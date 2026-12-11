import ResourcePage from "@/components/ResourcePage";

export default function Page() {
  return (
    <ResourcePage
      title="Inspections" endpoint="/inspections"
      columns={[{ key: "truckId", label: "Truck ID" }, { key: "driverId", label: "Driver ID" }, { key: "type", label: "Type" }, { key: "date", label: "Date" }, { key: "result", label: "Result" }]}
      fields={[
        { name: "truckId", label: "Truck ID", required: true },
        { name: "driverId", label: "Driver ID" },
        { name: "type", label: "Type (DVIR/DOT/Annual)" },
        { name: "date", label: "Date", type: "date", required: true },
        { name: "result", label: "Result (pass/fail)" }, { name: "notes", label: "Notes" },
      ]}
    />
  );
}
