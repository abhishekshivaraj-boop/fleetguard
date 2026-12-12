const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { Driver } = require("./driverController");

const safeUser = ({ passwordHash, ...rest }) => rest;

const sendToken = (res, user, status = 200) => {
  const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });
  res.cookie("token", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
  res.status(status).json({ token, user: safeUser(user) });
};

exports.register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    const normalized = email.toLowerCase();
    if (User.findOne((u) => u.email === normalized)) {
      return res.status(409).json({ message: "Email already registered" });
    }
    const passwordHash = await bcrypt.hash(password, 12);
    const user = User.create({ name, email: normalized, passwordHash, role: "driver" });
    sendToken(res, user, 201);
    Driver.create({ userId: user.id, name, email: normalized, status: "active", truckId: null });
  } 
  catch (err) {
   next(err);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = User.findOne((u) => u.email === email.toLowerCase());
    const ok = user && (await bcrypt.compare(password, user.passwordHash));
    if (!ok) return res.status(401).json({ message: "Invalid email or password" });
    sendToken(res, user);
  } catch (err) {
    next(err);
  }
};

exports.logout = (req, res) => {
  res.clearCookie("token");
  res.json({ message: "Logged out" });
};

exports.me = (req, res) => res.json({ user: safeUser(req.user) });
