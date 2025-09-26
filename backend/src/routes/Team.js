import express from "express";
import db from "../db.js"; 

const router = express.Router();

// GET semua anggota tim dari tabel users
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT id, username, email, role FROM users");
    res.json(rows);
  } catch (err) {
    console.error("Gagal ambil data tim:", err);
    res.status(500).json({ message: "Gagal ambil data tim" });
  }
});

export default router;
