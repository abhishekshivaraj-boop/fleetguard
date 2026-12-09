const fs = require("fs");
const path = require("path");
const { randomUUID } = require("crypto");

const DATA_DIR = path.join(__dirname, "..", "data");
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR);

module.exports = function createStore(name) {
  const file = path.join(DATA_DIR, `${name}.json`);
  if (!fs.existsSync(file)) fs.writeFileSync(file, "[]");

  const read = () => JSON.parse(fs.readFileSync(file, "utf8"));
  const write = (rows) => fs.writeFileSync(file, JSON.stringify(rows, null, 2));

  return {
    all: () => read(),
    findById: (id) => read().find((r) => r.id === id) || null,
    findOne: (fn) => read().find(fn) || null,
    filter: (fn) => read().filter(fn),
    create: (data) => {
      const rows = read();
      const row = { id: randomUUID(), ...data, createdAt: new Date().toISOString() };
      rows.push(row);
      write(rows);
      return row;
    },
    update: (id, changes) => {
      const rows = read();
      const i = rows.findIndex((r) => r.id === id);
      if (i === -1) return null;
      rows[i] = { ...rows[i], ...changes, updatedAt: new Date().toISOString() };
      write(rows);
      return rows[i];
    },
    remove: (id) => {
      const rows = read();
      const next = rows.filter((r) => r.id !== id);
      write(next);
      return next.length !== rows.length;
    },
  };
};