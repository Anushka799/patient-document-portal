const express = require("express");
const multer = require("multer");
const cors = require("cors");
const sqlite3 = require("sqlite3").verbose();
const path = require("path");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(express.json());

// Create uploads folder if missing
if (!fs.existsSync("./uploads")) {
    fs.mkdirSync("./uploads");
}

// Multer storage
const storage = multer.diskStorage({
    destination: "uploads/",
    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);
    }
});
const upload = multer({
    storage,
    fileFilter: (req, file, cb) => {
        if (file.mimetype !== "application/pdf") {
            return cb(new Error("Only PDF allowed"));
        }
        cb(null, true);
    }
});

// SQLite DB
const db = new sqlite3.Database("./documents.db");

db.run(`
CREATE TABLE IF NOT EXISTS documents (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    filename TEXT,
    filepath TEXT,
    filesize INTEGER,
    created_at TEXT
)
`);

// Upload API
app.post("/documents/upload", upload.single("file"), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: "No file uploaded" });
    }

    const { filename, path: filepath, size } = req.file;

    db.run(
        `INSERT INTO documents (filename, filepath, filesize, created_at)
         VALUES (?, ?, ?, datetime('now'))`,
        [filename, filepath, size],
        function (err) {
            if (err) return res.status(500).json({ error: err.message });

            res.json({ id: this.lastID, filename });
        }
    );
});

// List files
app.get("/documents", (req, res) => {
    db.all(`SELECT * FROM documents`, [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

// Download file
app.get("/documents/:id", (req, res) => {
    db.get(`SELECT * FROM documents WHERE id = ?`, [req.params.id], (err, row) => {
        if (!row) return res.status(404).json({ error: "File not found" });
        res.download(row.filepath, row.filename);
    });
});

// Delete file
app.delete("/documents/:id", (req, res) => {
    db.get(`SELECT * FROM documents WHERE id = ?`, [req.params.id], (err, row) => {
        if (!row) return res.status(404).json({ error: "File not found" });

        fs.unlinkSync(row.filepath);

        db.run(`DELETE FROM documents WHERE id = ?`, [req.params.id]);
        res.json({ message: "Deleted" });
    });
});

app.listen(5000, () => console.log("Backend running on port 5000"));
