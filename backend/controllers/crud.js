const pick = (obj, keys) =>
  Object.fromEntries(keys.filter((k) => obj[k] !== undefined).map((k) => [k, obj[k]]));

module.exports = (store, fields) => ({
  list: (req, res) => res.json(store.all()),
  get: (req, res) => {
    const row = store.findById(req.params.id);
    row ? res.json(row) : res.status(404).json({ message: "Not found" });
  },
  create: (req, res) => res.status(201).json(store.create(pick(req.body, fields))),
  update: (req, res) => {
    const row = store.update(req.params.id, pick(req.body, fields));
    row ? res.json(row) : res.status(404).json({ message: "Not found" });
  },
  remove: (req, res) =>
    store.remove(req.params.id)
      ? res.json({ message: "Deleted" })
      : res.status(404).json({ message: "Not found" }),
});