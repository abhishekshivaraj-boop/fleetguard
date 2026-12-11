import ResourcePage from "@/components/ResourcePage";

export default function Page() {
  return (
    <ResourcePage
      title="Drivers" endpoint="/drivers"
      columns={[{ key: "id", label: "ID" }, { key: "name", label: "Name" }, { key: "email", label: "Email" }, { key: "licenseNumber", label: "License" }, { key: "licenseExpiry", label: "Expiry" }, { key: "status", label: "Status" }]}
      fields={[
        { name: "name", label: "Name", required: true },
        { name: "email", label: "Email", type: "email", required: true },
        { name: "password", label: "Login password (default Driver@123)" },
        { name: "phone", label: "Phone" },
        { name: "licenseNumber", label: "License number" },
        { name: "licenseState", label: "License state" },
        { name: "licenseExpiry", label: "License expiry", type: "date" },
        { name: "truckId", label: "Truck ID" },
      ]}
    />
  );
}
