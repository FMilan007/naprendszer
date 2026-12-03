import express from "express";
import cors from "cors";
import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const pool = mysql.createPool({
  host: process.env.HOST || "localhost",
  user: process.env.USER || "root",
  password: process.env.PASSWORD || "",
  database: process.env.DATABASE || "naprendszer",
  port: Number(process.env.DBPORT || 3307),
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// GET /api/bolygok - minden bolygó minden mezője, a típus nevével kiegészítve
app.get("/api/bolygok", async (_req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT b.bolygo_id, b.neve, b.tipus_id, t.tipus_neve,
             b.tomeg, b.egyenlitori_sugar, b.holdak_szama,
             b.nap_tavolsag, b.fold_tavolsag, b.leiras, b.url
      FROM bolygok AS b
      INNER JOIN bolygo_tipusok AS t ON b.tipus_id = t.tipus_id
      ORDER BY b.bolygo_id
    `);
    res.status(200).json(rows);
  } catch (error) {
    console.error("Bolygók lekérdezése:", error);
    res.status(500).json({ uzenet: "Adatbázis-lekérdezési hiba." });
  }
});

// POST /api/torles - JSON body: { "id": 1 }
app.post("/api/torles", async (req, res) => {
  const id = Number(req.body?.id);
  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ uzenet: "Érvényes bolygo_id megadása kötelező." });
  }
  try {
    const [result] = await pool.execute(
      "DELETE FROM bolygok WHERE bolygo_id = ?", [id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ uzenet: "Nincs ilyen bolygó." });
    }
    res.status(200).json({ uzenet: "A bolygó törlése sikeres." });
  } catch (error) {
    console.error("Bolygó törlése:", error);
    res.status(500).json({ uzenet: "Adatbázishiba történt a törlés közben." });
  }
});

// POST /api/ujbolygo
app.post("/api/ujbolygo", async (req, res) => {
  const { neve, tipus_id, tomeg, egyenlitori_sugar, holdak_szama,
    nap_tavolsag, fold_tavolsag = null, leiras, url } = req.body || {};

  if (!String(neve || "").trim()) {
    return res.status(400).json({ uzenet: "A név megadása kötelező." });
  }
  const requiredNumbers = [tipus_id, tomeg, egyenlitori_sugar, holdak_szama, nap_tavolsag];
  if (requiredNumbers.some(v => v === undefined || v === null || v === "" || !Number.isFinite(Number(v))) ||
      !String(leiras || "").trim() || !String(url || "").trim()) {
    return res.status(400).json({ uzenet: "Minden kötelező mezőt ki kell tölteni." });
  }
  try {
    const [result] = await pool.execute(
      `INSERT INTO bolygok
       (neve, tipus_id, tomeg, egyenlitori_sugar, holdak_szama,
        nap_tavolsag, fold_tavolsag, leiras, url)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [String(neve).trim(), Number(tipus_id), Number(tomeg),
       Number(egyenlitori_sugar), Number(holdak_szama), Number(nap_tavolsag),
       fold_tavolsag === "" ? null : (fold_tavolsag === null ? null : Number(fold_tavolsag)),
       String(leiras).trim(), String(url).trim()]
    );
    res.status(201).json({ uzenet: "Az új bolygó rögzítése sikeres.", bolygo_id: result.insertId });
  } catch (error) {
    console.error("Új bolygó rögzítése:", error);
    res.status(500).json({ uzenet: "Adatbázishiba történt a rögzítés közben." });
  }
});

// GET /api/tipusok
app.get("/api/tipusok", async (_req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT tipus_id, tipus_neve FROM bolygo_tipusok ORDER BY tipus_id"
    );
    res.status(200).json(rows);
  } catch (error) {
    console.error("Típusok lekérdezése:", error);
    res.status(500).json({ uzenet: "Adatbázis-lekérdezési hiba." });
  }
});

const PORT = Number(process.env.PORT || 3000);
app.listen(PORT, () => console.log(`API fut: http://localhost:${PORT}`));
