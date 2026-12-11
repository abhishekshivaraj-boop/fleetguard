import ResourcePage from "@/components/ResourcePage";

export default function Page() {
  return (
    <ResourcePage
      title="Trucks" endpoint="/trucks"
      columns={[{ key: "id", label: "ID" }, { key: "unitNumber", label: "Unit" }, { key: "make", label: "Make" }, { key: "model", label: "Model" }, { key: "year", label: "Year" }, { key: "status", label: "Status" }]}
      fields={[
        { name: "unitNumber", label: "Unit number", required: true },
        { name: "make", label: "Make" }, { name: "model", label: "Model" },
        { name: "year", label: "Year", type: "number" },
        { name: "vin", label: "VIN" }, { name: "plate", label: "Plate" },
        { name: "status", label: "Status (active/maintenance)" },
        { name: "nextServiceDate", label: "Next service", type: "date" },
        { name: "insuranceExpiry", label: "Insurance expiry", type: "date" },
      ]}
    />
  );
}
