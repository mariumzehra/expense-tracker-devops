const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();
const PORT = process.env.PORT || 5000;
const DATA = process.env.DATA_FILE || "/data/expenses.json";
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
function readItems() {
  try { return JSON.parse(fs.readFileSync(DATA, "utf8")); }
  catch { return []; }
}
function writeItems(items) {
  fs.mkdirSync(path.dirname(DATA), { recursive: true });
  fs.writeFileSync(DATA, JSON.stringify(items, null, 2));
}
app.get("/api/health", (_req, res) => res.json({ status: "ok", service: "expense-app" }));
app.get("/api/expenses", (_req, res) => res.json(readItems()));
app.post("/api/expenses", (req, res) => {
  const { title, amount, category } = req.body;
  if (!title || !Number.isFinite(Number(amount)) || Number(amount) <= 0)
    return res.status(400).json({ error: "A title and positive amount are required" });
  const items = readItems();
  const item = { id: Date.now().toString(), title: String(title).trim(), amount: Number(amount),
    category: category || "Other", date: new Date().toISOString() };
  items.unshift(item); writeItems(items); res.status(201).json(item);
});
app.delete("/api/expenses/:id", (req, res) => {
  const items = readItems();
  const next = items.filter(x => x.id !== req.params.id);
  if (next.length === items.length) return res.status(404).json({ error: "Expense not found" });
  writeItems(next); res.json({ deleted: true });
});
app.listen(PORT, "0.0.0.0", () => console.log(`Expense app listening on ${PORT}`));
