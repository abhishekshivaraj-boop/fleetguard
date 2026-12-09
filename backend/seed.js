const bcrypt = require("bcryptjs");
const User = require("./models/User");

(async () => {
  const email = "admin@eldhub.com";
  if (User.findOne((u) => u.email === email)) return console.log("Admin already exists");
  const passwordHash = await bcrypt.hash("Admin@12345", 12);
  User.create({ name: "Admin", email, passwordHash, role: "admin" });
  console.log("Admin created: admin@eldhub.com / Admin@12345");
})();