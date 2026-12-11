import ResourcePage from "@/components/ResourcePage";

export default function Page() {
  return (
    <ResourcePage
      title="HOS Logs" endpoint="/hoslogs"
      columns={[{ key: "driverId", label: "Driver ID" }, { key: "status", label: "Status" }, { key: "start", label: "Start" }, { key: "end", label: "End" }, { key: "location", label: "Location" }]}
      fields={[
        { name: "driverId", label: "Driver ID", required: true },
        { name: "status", label: "Status (OFF/SB/D/ON)", required: true },
        { name: "start", label: "Start", type: "datetime-local", required: true },
        { name: "end", label: "End", type: "datetime-local" },
        { name: "location", label: "Location" }, { name: "notes", label: "Notes" },
      ]}
    />
  );
}
