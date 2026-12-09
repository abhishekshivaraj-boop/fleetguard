const B = "http://localhost:5000/api";

const call = async (method, path, body, token) => {
  const res = await fetch(B + path, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json();
  console.log(`\n${method} ${path} -> ${res.status}`);
  console.log(JSON.stringify(data, null, 2).slice(0, 600));
  return data;
};

(async () => {
  const admin = await call("POST", "/auth/login", { email: "admin@eldhub.com", password: "Admin@12345" });
  const t = admin.token;

  const truck = await call("POST", "/trucks", { unitNumber: "TRK-101", make: "Volvo", model: "VNL", year: 2022, status: "active" }, t);

  const email = `john${Date.now()}@test.com`;
  await call("POST", "/drivers", { name: "John Doe", email, licenseNumber: "DL123", licenseExpiry: "2027-01-10", truckId: truck.id }, t);

  await call("GET", "/admin/stats", null, t);

  const driver = await call("POST", "/auth/login", { email, password: "Driver@123" });
  await call("POST", "/driver/hos", { status: "D" }, driver.token);
  await call("GET", "/driver/me", null, driver.token);
})();
