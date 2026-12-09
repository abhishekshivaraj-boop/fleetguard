const createStore = require("./jsonStore");
const HosLogs = createStore("hoslogs");

const hours = (log) => ((log.end ? new Date(log.end) : new Date()) - new Date(log.start)) / 36e5;

exports.summary = (driverId) => {
  const logs = HosLogs.filter((l) => l.driverId === driverId);
  const midnight = new Date(); midnight.setHours(0, 0, 0, 0);
  const eightDaysAgo = new Date(Date.now() - 8 * 24 * 36e5);

  const drivingToday = logs
    .filter((l) => l.status === "D" && new Date(l.start) >= midnight)
    .reduce((s, l) => s + hours(l), 0);
  const cycleUsed = logs
    .filter((l) => ["D", "ON"].includes(l.status) && new Date(l.start) >= eightDaysAgo)
    .reduce((s, l) => s + hours(l), 0);
  const last = [...logs].sort((a, b) => new Date(b.start) - new Date(a.start))[0];

  const r = (n) => Math.round(n * 10) / 10;
  return {
    currentStatus: last ? last.status : "OFF",
    drivingToday: r(drivingToday),
    drivingRemaining: r(Math.max(0, 11 - drivingToday)),
    cycleUsed: r(cycleUsed),
    cycleRemaining: r(Math.max(0, 70 - cycleUsed)),
  };
};
exports.HosLogs = HosLogs;