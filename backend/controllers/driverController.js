const bcrypt = require("bcryptjs");
const createStore = require("../services/jsonStore");
const User = require("../models/User");
const crud = require("./crud");

const Driver = createStore("drivers");
const fields = ["name", "email", "phone", "licenseNumber", "licenseState", "licenseExpiry", "truckId", "status"];
const base = crud(Driver, fields);

exports.Driver = Driver;
exports.list = base.list;
exports.get = base.get;
exports.update = base.update;

exports.create = async (req, res, next) => {
  try {
    const { name, email, password = "Driver@123", phone, licenseNumber, licenseState, licenseExpiry, truckId } = req.body;
    if (!name || !email) return res.status(400).json({ message: "Name and email are required" });
    const mail = email.toLowerCase();
    if (User.findOne((u) => u.email === mail)) return res.status(409).json({ message: "Email already registered" });
    const user = User.create({ name, email: mail, passwordHash: await bcrypt.hash(password, 12), role: "driver" });
    const driver = Driver.create({
      userId: user.id, name, email: mail, phone, licenseNumber, licenseState, licenseExpiry,
      truckId: truckId || null, status: "active",
    });
    res.status(201).json(driver);
  } catch (err) {
    next(err);
  }
};

exports.remove = (req, res) => {
  const driver = Driver.findById(req.params.id);
  if (!driver) return res.status(404).json({ message: "Not found" });
  Driver.remove(driver.id);
  if (driver.userId) User.remove(driver.userId);
  res.json({ message: "Deleted" });
};
