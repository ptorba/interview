const express = require("express");
const fs = require("fs");
const path = require("path");
const { parse } = require("csv-parse/sync");

const app = express();
app.use(express.json());

const dbPath = path.join(__dirname, "db.csv");

function loadDb() {
  const raw = fs.readFileSync(dbPath, "utf-8");
  const rows = parse(raw, { columns: true, skip_empty_lines: true });
  return { data: rows };
}

let DB = loadDb();

app.get("/", (req, res) => {
  res.json(DB);
});

app.post("/save", (req, res) => {
  /**
   * Replaces whole DB with new one
   */
  try {
    const body = req.body;
    DB.data = body.data;
    res.json({ status: "success" });
  } catch (err) {
    res
      .status(500)
      .json({
        status: "error",
        message: err.stack || String(err),
      });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
