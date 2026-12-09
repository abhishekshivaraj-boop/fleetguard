const express = require("express");
const createStore = require("../services/jsonStore");
const crud = require("../controllers/crud");
const drivers = require("../controllers/driverController");
const { protect, authorize } = require("../middleware/auth");

const router = express.Router();
const adminOnly = [protect, authorize("admin")];

const mount = (name, c) => {
  const r = express.Router();
  r.get("/", c.list);
  r.get("/:id", c.get);
  r.post("/", c.create);
  r.put("/:id", c.update);
  r.delete("/:id", c.remove);
  router.use(`/${name}`, adminOnly, r);
};

mount("drivers", drivers);

const resources = {
  trucks: ["unitNumber", "make", "model", "year", "vin", "plate", "status", "nextServiceDate", "insuranceExpiry"],
  hoslogs: ["driverId", "status", "start", "end", "location", "notes"],
  inspections: ["truckId", "driverId", "type", "date", "result", "notes"],
  violations: ["driverId", "truckId", "type", "severity", "description", "date", "resolved"],
  notifications: ["userId", "title", "message", "read"],
};
for (const [name, fields] of Object.entries(resources)) {
  mount(name, crud(createStore(name), fields));
}

module.exports = router;
