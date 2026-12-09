const express = require("express");
const createStore = require("../services/jsonStore");
const { Driver } = require("../controllers/driverController");
const { summary, HosLogs } = require("../services/hos");
const { protect, authorize } = require("../middleware/auth");

const Trucks = createStore("trucks");
const Violations = createStore("violations");
const Inspections = createStore("inspections");
const Notifications = createStore("notifications");

const router = express.Router();
const daysUntil = (d) => (d ? Math.ceil((new Date(d) - Date.now()) / 864e5) : null);

// ---- admin ----
router.get("/admin/stats", protect, authorize("admin"), (req, res) => {
  const drivers = Driver.all();
  res.json({
    totalTrucks: Trucks.all().length,
    totalDrivers: drivers.length,
    activeDrivers: drivers.filter((d) => d.status === "active").length,
    openViolations: Violations.filter((v) => !v.resolved).length,
    licensesExpiringSoon: drivers.filter((d) => {
      const n = daysUntil(d.licenseExpiry);
      return n !== null && n <= 30;
    }).length,
    inspectionsThisMonth: Inspections.filter((i) => new Date(i.date).getMonth() === new Date().getMonth()).length,
  });
});

router.get("/hos/summary/:driverId", protect, authorize("admin"), (req, res) =>
  res.json(summary(req.params.driverId))
);

// ---- driver ----
const withDriver = (req, res, next) => {
  const driver = Driver.findOne((d) => d.userId === req.user.id);
  if (!driver) return res.status(404).json({ message: "No driver profile linked to this account" });
  req.driver = driver;
  next();
};

router.get("/driver/me", protect, authorize("driver"), withDriver, (req, res) => {
  const d = req.driver;
  res.json({
    driver: d,
    truck: d.truckId ? Trucks.findById(d.truckId) : null,
    hos: summary(d.id),
    licenseDaysLeft: daysUntil(d.licenseExpiry),
    hosLogs: HosLogs.filter((l) => l.driverId === d.id),
    inspections: Inspections.filter((i) => i.driverId === d.id),
    violations: Violations.filter((v) => v.driverId === d.id),
    notifications: Notifications.filter((n) => n.userId === req.user.id),
  });
});

router.post("/driver/hos", protect, authorize("driver"), withDriver, (req, res) => {
  const { status, start, end, location, notes } = req.body;
  if (!["OFF", "SB", "D", "ON"].includes(status)) return res.status(400).json({ message: "Invalid status" });
  const log = HosLogs.create({
    driverId: req.driver.id, status, start: start || new Date().toISOString(), end: end || null, location, notes,
  });
  res.status(201).json(log);
});

module.exports = router;
