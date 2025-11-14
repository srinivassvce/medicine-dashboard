const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect / create database file
const db = new sqlite3.Database("./data/medicines.db");

// Ensure the users table has the `password` column. If this DB file was created
// earlier without the password column, queries that reference it will fail with
// `SQLITE_ERROR: no such column: password`. We check the table schema and add
// the column if it's missing (safe ALTER TABLE ADD COLUMN).
db.all("PRAGMA table_info(users)", (err, cols) => {
  if (err) {
    // If the table doesn't exist yet, PRAGMA returns empty result — creation
    // is handled below by CREATE TABLE IF NOT EXISTS.
    console.warn("Could not inspect users table schema:", err.message);
    return;
  }

  const hasPassword = Array.isArray(cols) && cols.some((c) => c.name === "password");
  if (!hasPassword) {
    console.log("Adding missing 'password' column to users table...");
    db.run("ALTER TABLE users ADD COLUMN password TEXT", (alterErr) => {
      if (alterErr) console.error("Failed to add password column:", alterErr.message);
      else console.log("'password' column added.");
    });
  }
});

// Ensure FREQUENCY table has the boolean columns we expect for the UI
db.all("PRAGMA table_info(FREQUENCY)", (err, cols) => {
  if (err) {
    console.warn("Could not inspect FREQUENCY table schema:", err.message);
    return;
  }

  const expected = [
    "BEFORE_BREAKFAST",
    "BEFORE_LUNCH",
    "BEFORE_DINNER",
    "AFTER_BREAKFAST",
    "AFTER_LUNCH",
    "AFTER_DINNER",
  ];

  const existing = Array.isArray(cols) ? cols.map((c) => c.name) : [];
  for (const col of expected) {
    if (!existing.includes(col)) {
      console.log(`Adding missing '${col}' column to FREQUENCY table...`);
      db.run(`ALTER TABLE FREQUENCY ADD COLUMN ${col} INTEGER DEFAULT 0`, (alterErr) => {
        if (alterErr) console.error(`Failed to add ${col} column:`, alterErr.message);
        else console.log(`'${col}' column added.`);
      });
    }
  }
});

// ⬇️ CREATE TABLES ON STARTUP
db.run(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE,
    password TEXT NOT NULL
  )
`);

db.run(`
  CREATE TABLE IF NOT EXISTS FREQUENCY (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    BEFORE_BREAKFAST INTEGER DEFAULT 0,
    BEFORE_LUNCH INTEGER DEFAULT 0,
    BEFORE_DINNER INTEGER DEFAULT 0,
    AFTER_BREAKFAST INTEGER DEFAULT 0,
    AFTER_LUNCH INTEGER DEFAULT 0,
    AFTER_DINNER INTEGER DEFAULT 0
  )
    `)

db.run(`
  CREATE TABLE IF NOT EXISTS medicines (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    user_id INTEGER,
    dosage INTEGER,
    frequency_id INTEGER,
    FOREIGN KEY(user_id) REFERENCES users(id), 
    FOREIGN KEY(frequency_id) REFERENCES FREQUENCY(id)
  )
`);

// API routes
app.get("/users", (req, res) => {
  db.all("SELECT * FROM users", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post("/signup", (req, res) => {
  const { name, password, email } = req.body;
  db.run(
    "INSERT INTO users (name, password, email) VALUES (?, ?, ?)",
    [name, password, email],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({ id: this.lastID });
    }
  );
})

app.post("/login", (req, res) => {
  const { email, password } = req.body;
  db.get(
    "SELECT id, name, email FROM users WHERE email = ? AND password = ?",
    [email, password],
    (err, row) => {
      if (err) 
        return res.status(500).json({ error: err.message });
      if (!row) return res.status(404).json({ error: "User not found" });
      res.json(row);
    } );
});

app.post("/medicines", (req, res) => {
  const { name, description, user_id, dosage, frequency } = req.body;
  // Insert frequency first
  db.run(
    `INSERT INTO FREQUENCY 
      (BEFORE_BREAKFAST, BEFORE_LUNCH, BEFORE_DINNER, AFTER_BREAKFAST, AFTER_LUNCH, AFTER_DINNER)
      VALUES (?, ?, ?, ?, ?, ?)`,
    [
      frequency.before.breakfast ? 1 : 0,
      frequency.before.lunch ? 1 : 0,
      frequency.before.dinner ? 1 : 0,
      frequency.after.breakfast ? 1 : 0,
      frequency.after.lunch ? 1 : 0,
      frequency.after.dinner ? 1 : 0,
    ],
    function (freqErr) {
      if (freqErr) return res.status(500).json({ error: freqErr.message });
      const frequency_id = this.lastID;
      // Now insert medicine with frequency_id
      db.run(
        "INSERT INTO medicines (name, description, user_id, dosage, frequency_id) VALUES (?, ?, ?, ?, ?)",
        [name, description, user_id, dosage, frequency_id],
        function (medErr) {
          if (medErr) return res.status(500).json({ error: medErr.message });
          res.status(201).json({ id: this.lastID });
        }
      );
    }
  );
});

// GET all medicines with nested frequency object matching the UI shape
app.get("/medicines", (req, res) => {
  const userId = req.query.user_id;
  
  if (!userId) {
    return res.status(400).json({ error: "user_id query parameter is required" });
  }

  const sql = `
    SELECT m.id as id, m.name as name, m.description as description, m.user_id as user_id, m.dosage as dosage,
           f.BEFORE_BREAKFAST, f.BEFORE_LUNCH, f.BEFORE_DINNER,
           f.AFTER_BREAKFAST, f.AFTER_LUNCH, f.AFTER_DINNER
    FROM medicines m
    JOIN FREQUENCY f ON m.frequency_id = f.id
    WHERE m.user_id = ?
  `;

  db.all(sql, [userId], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });

    const mapped = rows.map((r) => ({
      id: r.id,
      name: r.name,
      description: r.description,
      user_id: r.user_id,
      dosage: r.dosage,
      frequency: {
        before: {
          breakfast: !!r.BEFORE_BREAKFAST,
          lunch: !!r.BEFORE_LUNCH,
          dinner: !!r.BEFORE_DINNER,
        },
        after: {
          breakfast: !!r.AFTER_BREAKFAST,
          lunch: !!r.AFTER_LUNCH,
          dinner: !!r.AFTER_DINNER,
        },
      },
    }));

    res.json(mapped);
  });
});

// Start server
app.listen(4000, () => console.log("Server running on port 4000"));
